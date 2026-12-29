"""A tiny certificate chain built locally: a root CA signs a server certificate,
then we check the signature, the names and the dates. No network needed.
Demo only: real CAs keep root keys offline in hardware security modules."""
import datetime as dt
from cryptography import x509
from cryptography.x509.oid import NameOID
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec


def _name(cn: str) -> x509.Name:
    return x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, cn)])


def build_chain(hostname: str = "shop.example"):
    now = dt.datetime.now(dt.timezone.utc)
    ca_key = ec.generate_private_key(ec.SECP256R1())
    ca_cert = (x509.CertificateBuilder()
               .subject_name(_name("Demo Root CA")).issuer_name(_name("Demo Root CA"))
               .public_key(ca_key.public_key()).serial_number(x509.random_serial_number())
               .not_valid_before(now).not_valid_after(now + dt.timedelta(days=3650))
               .add_extension(x509.BasicConstraints(ca=True, path_length=0), critical=True)
               .sign(ca_key, hashes.SHA256()))
    srv_key = ec.generate_private_key(ec.SECP256R1())
    srv_cert = (x509.CertificateBuilder()
                .subject_name(_name(hostname)).issuer_name(ca_cert.subject)
                .public_key(srv_key.public_key()).serial_number(x509.random_serial_number())
                .not_valid_before(now).not_valid_after(now + dt.timedelta(days=90))
                .add_extension(x509.SubjectAlternativeName([x509.DNSName(hostname)]), critical=False)
                .sign(ca_key, hashes.SHA256()))
    return ca_cert, srv_cert


def check(ca_cert, srv_cert, expected_host: str) -> bool:
    now = dt.datetime.now(dt.timezone.utc)
    try:
        srv_cert.verify_directly_issued_by(ca_cert)      # signature + issuer name
    except Exception:
        return False
    if not (srv_cert.not_valid_before_utc <= now <= srv_cert.not_valid_after_utc):
        return False
    sans = srv_cert.extensions.get_extension_for_class(x509.SubjectAlternativeName)
    return expected_host in sans.value.get_values_for_type(x509.DNSName)


if __name__ == "__main__":
    ca, srv = build_chain()
    print("issuer :", srv.issuer.rfc4514_string())
    print("subject:", srv.subject.rfc4514_string())
    print("valid for shop.example:", check(ca, srv, "shop.example"))
    print("valid for evil.example:", check(ca, srv, "evil.example"))
    other_ca, _ = build_chain()
    print("signed by a different CA:", check(other_ca, srv, "shop.example"))
