#version 330 core
// Runs once per PIXEL (fragment) the triangle covers. Decides its colour.
in vec3 vNormal;
uniform vec3 uLightDir;     // direction towards the light, normalised
uniform vec3 uColor;
out vec4 fragColor;

void main() {
    float diffuse = max(dot(normalize(vNormal), uLightDir), 0.0);   // Lambert
    vec3 rgb = uColor * (0.1 + 0.9 * diffuse);
    fragColor = vec4(rgb, 1.0);
}
