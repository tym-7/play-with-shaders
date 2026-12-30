vec4 frag(vec2 pos, vec2 uv, vec4 color, sampler2D tex) {
    vec4 pixel = def_frag();
    float luminance = dot(pixel.rgb, vec3(0.299, 0.587, 0.114));
    return vec4(vec3(luminance), pixel.a);
}
