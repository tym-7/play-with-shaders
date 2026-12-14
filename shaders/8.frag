vec3 blendOverlay(vec3 base, vec3 blend) {
    vec3 multiply = 2.0 * base * blend;
    vec3 screen   = 1.0 - 2.0 * (1.0 - base) * (1.0 - blend);
    vec3 mask     = step(0.5, base);
    return mix(multiply, screen, mask);
}

vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
    vec4 pixel = def_frag();
    const vec3 overlay = vec3(27.0, 20.0, 70.0) / 255.0;
    float opacity = 0.3;
    vec3 shade = blendOverlay(pixel.rgb, overlay);
    vec3 colored = mix(pixel.rgb, shade, opacity);
    return vec4(colored, pixel.a);
}
