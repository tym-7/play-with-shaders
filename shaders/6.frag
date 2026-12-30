vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
    vec4 pixel = def_frag();
    const vec3 overlay = vec3(155.0, 175.0, 203.0) / 255.0;
    float opacity = 0.5;
    vec3 blended = mix(pixel.rgb, overlay, opacity);
    return vec4(blended), pixel.a);
}
