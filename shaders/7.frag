vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
    vec4 pixel = def_frag();
    const vec3 overlay = vec3(25.0, 25.0, 25.0) / 255.0;
    float opacity = 0.5;
    vec3 shade = min(pixel.rgb, overlay);
    vec3 colored = mix(pixel.rgb, shade, opacity);
    return vec4(colored, pixel.a);
}
