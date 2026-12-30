vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
    vec4 pixel = def_frag();
    const vec3 overlay = vec3(25.0, 25.0, 25.0) / 255.0;
    float opacity = 0.5;
    vec3 shade = min(pixel.rgb, overlay);
    vec3 colored = mix(pixel.rgb, shade, opacity);
    return vec4(colored, pixel.a);
}

// i found one on google that was like
// # version 300 es
// precision medium float
// uniform sampler2D u_texture
// in vec2 v_uv
// out vec4 fragColor
// void main() {
// vec4 color = texture(u_texture, v_uv);
// float luminance = dot(color.rgb, vec3(0.299, 0.587, 0.114));
// fragColor = vec4(luminance, luminance, luminance, color.a)
// }
// do i have to convert this?
