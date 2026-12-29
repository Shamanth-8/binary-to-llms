#version 330 core
// Runs once per VERTEX. Moves it to the screen and passes data on.
layout(location = 0) in vec3 aPosition;   // from the mesh
layout(location = 1) in vec3 aNormal;

uniform mat4 uModel;        // object -> world
uniform mat4 uViewProj;     // world -> clip (camera and perspective)

out vec3 vNormal;           // handed to the fragment shader, interpolated

void main() {
    vNormal = mat3(uModel) * aNormal;            // fine if there is no non-uniform scale
    gl_Position = uViewProj * uModel * vec4(aPosition, 1.0);
}
