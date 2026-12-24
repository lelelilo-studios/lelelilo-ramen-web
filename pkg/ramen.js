export class Band {
__destroy_into_raw() {
const ptr = this.__wbg_ptr;
this.__wbg_ptr = 0;
BandFinalization.unregister(this);
return ptr;
}
free() {
const ptr = this.__destroy_into_raw();
wasm.__wbg_band_free(ptr, 0);
}
bar() {
const ret = wasm.band_bar(this.__wbg_ptr);
return takeObject(ret);
}
constructor(song, seed) {
const ret = wasm.band_new(song, seed);
this.__wbg_ptr = ret;
BandFinalization.register(this, this.__wbg_ptr, this);
return this;
}
}
if (Symbol.dispose) Band.prototype[Symbol.dispose] = Band.prototype.free;
export function finger(id, phase, x, y) {
wasm.finger(id, phase, x, y);
}
export function make_sound(index, variant) {
const ret = wasm.make_sound(index, variant);
return takeObject(ret);
}
export function page_hidden() {
wasm.page_hidden();
}
export function place_arrived(index, bytes) {
const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export);
const len0 = WASM_VECTOR_LEN;
wasm.place_arrived(index, ptr0, len0);
}
export function room() {
const ret = wasm.room();
return takeObject(ret);
}
export function shape_line(id, samples, rate) {
const ptr0 = passStringToWasm0(id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len0 = WASM_VECTOR_LEN;
const ptr1 = passArrayF32ToWasm0(samples, wasm.__wbindgen_export);
const len1 = WASM_VECTOR_LEN;
const ret = wasm.shape_line(ptr0, len0, ptr1, len1, rate);
return takeObject(ret);
}
export function sound_table() {
const ret = wasm.sound_table();
return takeObject(ret);
}
export function start() {
wasm.start();
}
function __wbg_get_imports() {
const import0 = {
__proto__: null,
__wbg_Window_c7f91e3f80ae0a0e: function(arg0) {
const ret = getObject(arg0).Window;
return addHeapObject(ret);
},
__wbg_Window_e6de206fcec1f90b: function(arg0) {
const ret = getObject(arg0).Window;
return addHeapObject(ret);
},
__wbg_WorkerGlobalScope_5b1c3fa5eed8a42d: function(arg0) {
const ret = getObject(arg0).WorkerGlobalScope;
return addHeapObject(ret);
},
__wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
const ret = debugString(getObject(arg1));
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
const ret = typeof(getObject(arg0)) === 'function';
return ret;
},
__wbg___wbindgen_is_null_e343b7d08827ba72: function(arg0) {
const ret = getObject(arg0) === null;
return ret;
},
__wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {
const ret = typeof(getObject(arg0)) === 'string';
return ret;
},
__wbg___wbindgen_is_undefined_8865fb403f8fe9d8: function(arg0) {
const ret = getObject(arg0) === undefined;
return ret;
},
__wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
throw new Error(getStringFromWasm0(arg0, arg1));
},
__wbg__wbg_cb_unref_dcc1a90847f04c41: function(arg0) {
getObject(arg0)._wbg_cb_unref();
},
__wbg_abort_f78b99d80248bacb: function(arg0) {
getObject(arg0).abort();
},
__wbg_activeElement_69b55e3697f14d9b: function(arg0) {
const ret = getObject(arg0).activeElement;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_addEventListener_4d0db17c671ea324: function() { return handleError(function (arg0, arg1, arg2, arg3) {
getObject(arg0).addEventListener(getStringFromWasm0(arg1, arg2), getObject(arg3));
}, arguments); },
__wbg_addListener_9c6dc1a2122ca548: function() { return handleError(function (arg0, arg1) {
getObject(arg0).addListener(getObject(arg1));
}, arguments); },
__wbg_altKey_1e5fe17a42050103: function(arg0) {
const ret = getObject(arg0).altKey;
return ret;
},
__wbg_altKey_cfb4c4fab9a7d0d0: function(arg0) {
const ret = getObject(arg0).altKey;
return ret;
},
__wbg_animate_8f41e2f47c7d04ab: function(arg0, arg1, arg2) {
const ret = getObject(arg0).animate(getObject(arg1), getObject(arg2));
return addHeapObject(ret);
},
__wbg_appendChild_fb8c52e7dd8484ea: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).appendChild(getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_beginRenderPass_0d07417115f8f7c8: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).beginRenderPass(getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_blockSize_1e07d486d3f2411b: function(arg0) {
const ret = getObject(arg0).blockSize;
return ret;
},
__wbg_body_e549239eaff082e1: function(arg0) {
const ret = getObject(arg0).body;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_brand_3bc196a43eceb8af: function(arg0, arg1) {
const ret = getObject(arg1).brand;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_brands_b7dcf262485c3e7c: function(arg0) {
const ret = getObject(arg0).brands;
return addHeapObject(ret);
},
__wbg_button_1aa380c7ca420cd1: function(arg0) {
const ret = getObject(arg0).button;
return ret;
},
__wbg_buttons_de1e6c7f6de70736: function(arg0) {
const ret = getObject(arg0).buttons;
return ret;
},
__wbg_buzz_3bee1e92ef3c4b98: function(arg0, arg1) {
var v0 = getArrayU32FromWasm0(arg0, arg1).slice();
wasm.__wbindgen_export4(arg0, arg1 * 4, 4);
lelelilo.buzz(v0);
},
__wbg_cancelAnimationFrame_6d30ac112c49342a: function() { return handleError(function (arg0, arg1) {
getObject(arg0).cancelAnimationFrame(arg1);
}, arguments); },
__wbg_cancelIdleCallback_135bd38b499a17f1: function(arg0, arg1) {
getObject(arg0).cancelIdleCallback(arg1 >>> 0);
},
__wbg_cancel_65f38182e2eeac5c: function(arg0) {
getObject(arg0).cancel();
},
__wbg_catch_92594c2d17f55f12: function(arg0, arg1) {
const ret = getObject(arg0).catch(getObject(arg1));
return addHeapObject(ret);
},
__wbg_checked_846e4f93f3fd1369: function(arg0, arg1, arg2, arg3) {
var v0 = getArrayF32FromWasm0(arg0, arg1).slice();
wasm.__wbindgen_export4(arg0, arg1 * 4, 4);
lelelilo.checked(v0, getStringFromWasm0(arg2, arg3));
},
__wbg_clearTimeout_c7bc4c3c7a7774af: function(arg0, arg1) {
getObject(arg0).clearTimeout(arg1);
},
__wbg_clientHeight_33dd2a2c8630a1f1: function(arg0) {
const ret = getObject(arg0).clientHeight;
return ret;
},
__wbg_clientWidth_08d5512595aacb73: function(arg0) {
const ret = getObject(arg0).clientWidth;
return ret;
},
__wbg_close_910d189411ba5062: function(arg0) {
getObject(arg0).close();
},
__wbg_code_422d539f5d7bacbb: function(arg0, arg1) {
const ret = getObject(arg1).code;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_configure_f99faab92b5e744d: function() { return handleError(function (arg0, arg1) {
getObject(arg0).configure(getObject(arg1));
}, arguments); },
__wbg_contains_dd3796baeaeb3211: function(arg0, arg1) {
const ret = getObject(arg0).contains(getObject(arg1));
return ret;
},
__wbg_contentRect_65cd41b1e711b4e1: function(arg0) {
const ret = getObject(arg0).contentRect;
return addHeapObject(ret);
},
__wbg_copyTextureToBuffer_2875a5413ff69267: function() { return handleError(function (arg0, arg1, arg2, arg3) {
getObject(arg0).copyTextureToBuffer(getObject(arg1), getObject(arg2), getObject(arg3));
}, arguments); },
__wbg_createBindGroupLayout_45e16e6a488ebf6b: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).createBindGroupLayout(getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_createBindGroup_ec4dc4d9e46e1104: function(arg0, arg1) {
const ret = getObject(arg0).createBindGroup(getObject(arg1));
return addHeapObject(ret);
},
__wbg_createBuffer_9f4e696755111e6a: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).createBuffer(getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_createCommandEncoder_a5136f45baaba888: function(arg0, arg1) {
const ret = getObject(arg0).createCommandEncoder(getObject(arg1));
return addHeapObject(ret);
},
__wbg_createElement_74049073a11f9c31: function() { return handleError(function (arg0, arg1, arg2) {
const ret = getObject(arg0).createElement(getStringFromWasm0(arg1, arg2));
return addHeapObject(ret);
}, arguments); },
__wbg_createObjectURL_2f3b38279fe61801: function() { return handleError(function (arg0, arg1) {
const ret = URL.createObjectURL(getObject(arg1));
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
}, arguments); },
__wbg_createPipelineLayout_a955ff1e35a63634: function(arg0, arg1) {
const ret = getObject(arg0).createPipelineLayout(getObject(arg1));
return addHeapObject(ret);
},
__wbg_createRenderPipeline_5147343dc33b1e18: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).createRenderPipeline(getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_createSampler_2fe8901be471a83a: function(arg0, arg1) {
const ret = getObject(arg0).createSampler(getObject(arg1));
return addHeapObject(ret);
},
__wbg_createShaderModule_f540847678b68e08: function(arg0, arg1) {
const ret = getObject(arg0).createShaderModule(getObject(arg1));
return addHeapObject(ret);
},
__wbg_createTexture_5e05f1b82904ab79: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).createTexture(getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_createView_e5524224d95f3815: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).createView(getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_ctrlKey_282349f48e6cb157: function(arg0) {
const ret = getObject(arg0).ctrlKey;
return ret;
},
__wbg_ctrlKey_8b5101745e8782fa: function(arg0) {
const ret = getObject(arg0).ctrlKey;
return ret;
},
__wbg_debug_52bda05ddf50b736: function(arg0) {
console.debug(getObject(arg0));
},
__wbg_deltaMode_6280d8266d5520f5: function(arg0) {
const ret = getObject(arg0).deltaMode;
return ret;
},
__wbg_deltaX_d330516e89f03877: function(arg0) {
const ret = getObject(arg0).deltaX;
return ret;
},
__wbg_deltaY_7abc8fc9878d0002: function(arg0) {
const ret = getObject(arg0).deltaY;
return ret;
},
__wbg_description_a6d69e2e949ce306: function(arg0, arg1) {
const ret = getObject(arg1).description;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_devicePixelContentBoxSize_83d4c55aa7829e7a: function(arg0) {
const ret = getObject(arg0).devicePixelContentBoxSize;
return addHeapObject(ret);
},
__wbg_devicePixelRatio_7d39e9af5448d3d4: function(arg0) {
const ret = getObject(arg0).devicePixelRatio;
return ret;
},
__wbg_disconnect_1eac4c705724307d: function(arg0) {
getObject(arg0).disconnect();
},
__wbg_disconnect_7fcd2c742214cafa: function(arg0) {
getObject(arg0).disconnect();
},
__wbg_dispatchEvent_57e1a8af186ff471: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).dispatchEvent(getObject(arg1));
return ret;
}, arguments); },
__wbg_document_9854e03c05fc8834: function(arg0) {
const ret = getObject(arg0).document;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_drawIndexed_8bcec1419f35c7a6: function(arg0, arg1, arg2, arg3, arg4, arg5) {
getObject(arg0).drawIndexed(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4, arg5 >>> 0);
},
__wbg_draw_977efcdcd4b12838: function(arg0, arg1, arg2, arg3, arg4) {
getObject(arg0).draw(arg1 >>> 0, arg2 >>> 0, arg3 >>> 0, arg4 >>> 0);
},
__wbg_end_3bbedaa037606029: function(arg0) {
getObject(arg0).end();
},
__wbg_error_200f31277a98b99f: function(arg0) {
const ret = getObject(arg0).error;
return addHeapObject(ret);
},
__wbg_error_757e9472f8410341: function(arg0, arg1) {
let deferred0_0;
let deferred0_1;
try {
deferred0_0 = arg0;
deferred0_1 = arg1;
console.error(getStringFromWasm0(arg0, arg1));
} finally {
wasm.__wbindgen_export4(deferred0_0, deferred0_1, 1);
}
},
__wbg_error_a30e98d44009f1bb: function(arg0, arg1) {
console.error(getObject(arg0), getObject(arg1));
},
__wbg_error_c9cf3fc2064683a9: function(arg0) {
console.error(getObject(arg0));
},
__wbg_file_256dda6f09130f51: function(arg0, arg1) {
const ret = lelelilo.file(getStringFromWasm0(arg0, arg1));
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_finish_49529a046631ad9a: function(arg0) {
const ret = getObject(arg0).finish();
return addHeapObject(ret);
},
__wbg_finish_678df663961386ff: function(arg0, arg1) {
const ret = getObject(arg0).finish(getObject(arg1));
return addHeapObject(ret);
},
__wbg_focus_f740d61348f422e7: function() { return handleError(function (arg0) {
getObject(arg0).focus();
}, arguments); },
__wbg_fullscreenElement_3f3cceda5e10c3b1: function(arg0) {
const ret = getObject(arg0).fullscreenElement;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_getCoalescedEvents_3e003f63d9ebbc05: function(arg0) {
const ret = getObject(arg0).getCoalescedEvents;
return addHeapObject(ret);
},
__wbg_getCoalescedEvents_5ede508ad5988d75: function(arg0) {
const ret = getObject(arg0).getCoalescedEvents();
return addHeapObject(ret);
},
__wbg_getComputedStyle_dd0f456804795fd6: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).getComputedStyle(getObject(arg1));
return isLikeNone(ret) ? 0 : addHeapObject(ret);
}, arguments); },
__wbg_getContext_635e36719cad2623: function() { return handleError(function (arg0, arg1, arg2) {
const ret = getObject(arg0).getContext(getStringFromWasm0(arg1, arg2));
return isLikeNone(ret) ? 0 : addHeapObject(ret);
}, arguments); },
__wbg_getContext_e567868594d2e0c6: function() { return handleError(function (arg0, arg1, arg2) {
const ret = getObject(arg0).getContext(getStringFromWasm0(arg1, arg2));
return isLikeNone(ret) ? 0 : addHeapObject(ret);
}, arguments); },
__wbg_getCurrentTexture_de7133bb1a828045: function() { return handleError(function (arg0) {
const ret = getObject(arg0).getCurrentTexture();
return addHeapObject(ret);
}, arguments); },
__wbg_getElementById_cc94972b404e4eaa: function(arg0, arg1, arg2) {
const ret = getObject(arg0).getElementById(getStringFromWasm0(arg1, arg2));
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_getMappedRange_cd3dc2fcd533d3b9: function() { return handleError(function (arg0, arg1, arg2) {
const ret = getObject(arg0).getMappedRange(arg1, arg2);
return addHeapObject(ret);
}, arguments); },
__wbg_getOwnPropertyDescriptor_544b699e978e9c92: function(arg0, arg1) {
const ret = Object.getOwnPropertyDescriptor(getObject(arg0), getObject(arg1));
return addHeapObject(ret);
},
__wbg_getPreferredCanvasFormat_f775f4ebe1768892: function(arg0) {
const ret = getObject(arg0).getPreferredCanvasFormat();
return (__wbindgen_enum_GpuTextureFormat.indexOf(ret) + 1 || 102) - 1;
},
__wbg_getPropertyValue_e90a3628c2de4fb6: function() { return handleError(function (arg0, arg1, arg2, arg3) {
const ret = getObject(arg1).getPropertyValue(getStringFromWasm0(arg2, arg3));
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
}, arguments); },
__wbg_get_6c896e0571ddae51: function(arg0, arg1) {
const ret = getObject(arg0)[arg1 >>> 0];
return addHeapObject(ret);
},
__wbg_get_fd12a9100976c296: function(arg0, arg1) {
const ret = getObject(arg0)[arg1 >>> 0];
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
const ret = getObject(arg0)[arg1 >>> 0];
return addHeapObject(ret);
},
__wbg_gpu_c7d57fb68edbac19: function(arg0) {
const ret = getObject(arg0).gpu;
return addHeapObject(ret);
},
__wbg_height_c9feb8f4a9a61abc: function(arg0) {
const ret = getObject(arg0).height;
return ret;
},
__wbg_info_26925f73a2eee895: function(arg0) {
console.info(getObject(arg0));
},
__wbg_info_3c45b8cfbbacab3b: function(arg0) {
const ret = getObject(arg0).info;
return addHeapObject(ret);
},
__wbg_inlineSize_edbf0c52598aa763: function(arg0) {
const ret = getObject(arg0).inlineSize;
return ret;
},
__wbg_insets_ba4edec0b12701e9: function(arg0) {
const ret = lelelilo.insets();
const ptr1 = passArrayF32ToWasm0(ret, wasm.__wbindgen_export);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_instanceof_GpuOutOfMemoryError_829d8185d83170f0: function(arg0) {
let result;
try {
result = getObject(arg0) instanceof GPUOutOfMemoryError;
} catch (_) {
result = false;
}
const ret = result;
return ret;
},
__wbg_instanceof_GpuValidationError_83f906582a640f23: function(arg0) {
let result;
try {
result = getObject(arg0) instanceof GPUValidationError;
} catch (_) {
result = false;
}
const ret = result;
return ret;
},
__wbg_instanceof_HtmlCanvasElement_0a30c11fbbf41841: function(arg0) {
let result;
try {
result = getObject(arg0) instanceof HTMLCanvasElement;
} catch (_) {
result = false;
}
const ret = result;
return ret;
},
__wbg_instanceof_Window_82d71df4eddf88bc: function(arg0) {
let result;
try {
result = getObject(arg0) instanceof Window;
} catch (_) {
result = false;
}
const ret = result;
return ret;
},
__wbg_isFallbackAdapter_3acf34ef5402fce5: function(arg0) {
const ret = getObject(arg0).isFallbackAdapter;
return ret;
},
__wbg_isIntersecting_5d3fdbe3657db3f3: function(arg0) {
const ret = getObject(arg0).isIntersecting;
return ret;
},
__wbg_is_4b278c0bd3caba97: function(arg0, arg1) {
const ret = Object.is(getObject(arg0), getObject(arg1));
return ret;
},
__wbg_key_1193871533b99ae5: function(arg0, arg1) {
const ret = getObject(arg1).key;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_label_0752a49b0bb6f2c4: function(arg0, arg1) {
const ret = getObject(arg1).label;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_length_7f3c00c40364105e: function(arg0) {
const ret = getObject(arg0).length;
return ret;
},
__wbg_length_d4bdea10311bd9cf: function(arg0) {
const ret = getObject(arg0).length;
return ret;
},
__wbg_limits_f4203404018656d1: function(arg0) {
const ret = getObject(arg0).limits;
return addHeapObject(ret);
},
__wbg_location_9c46e8ada95d3174: function(arg0) {
const ret = getObject(arg0).location;
return addHeapObject(ret);
},
__wbg_location_c84627eceac83abd: function(arg0) {
const ret = getObject(arg0).location;
return ret;
},
__wbg_log_17c30ef363c61cf4: function(arg0) {
console.log(getObject(arg0));
},
__wbg_loop_ef8b2e124134fd45: function(arg0, arg1, arg2, arg3) {
lelelilo.loop(arg0 >>> 0, arg1, arg2, arg3);
},
__wbg_mapAsync_84aeaa5780c9b8c7: function(arg0, arg1, arg2, arg3) {
const ret = getObject(arg0).mapAsync(arg1 >>> 0, arg2, arg3);
return addHeapObject(ret);
},
__wbg_matchMedia_8a4857f947f11f82: function() { return handleError(function (arg0, arg1, arg2) {
const ret = getObject(arg0).matchMedia(getStringFromWasm0(arg1, arg2));
return isLikeNone(ret) ? 0 : addHeapObject(ret);
}, arguments); },
__wbg_matches_778d0873b064b1bf: function(arg0) {
const ret = getObject(arg0).matches;
return ret;
},
__wbg_maxBindGroupsPlusVertexBuffers_d6dffc4ad89f024c: function(arg0) {
const ret = getObject(arg0).maxBindGroupsPlusVertexBuffers;
return ret;
},
__wbg_maxBindGroups_e8bcce17037d7413: function(arg0) {
const ret = getObject(arg0).maxBindGroups;
return ret;
},
__wbg_maxBindingsPerBindGroup_ef08905e194a1e54: function(arg0) {
const ret = getObject(arg0).maxBindingsPerBindGroup;
return ret;
},
__wbg_maxBufferSize_b1db4c8964be17cf: function(arg0) {
const ret = getObject(arg0).maxBufferSize;
return ret;
},
__wbg_maxColorAttachmentBytesPerSample_ac08ed619898c87e: function(arg0) {
const ret = getObject(arg0).maxColorAttachmentBytesPerSample;
return ret;
},
__wbg_maxColorAttachments_d1f42a41baed04ad: function(arg0) {
const ret = getObject(arg0).maxColorAttachments;
return ret;
},
__wbg_maxComputeInvocationsPerWorkgroup_2fee70c64ef20a73: function(arg0) {
const ret = getObject(arg0).maxComputeInvocationsPerWorkgroup;
return ret;
},
__wbg_maxComputeWorkgroupSizeX_2c2884390e0f2002: function(arg0) {
const ret = getObject(arg0).maxComputeWorkgroupSizeX;
return ret;
},
__wbg_maxComputeWorkgroupSizeY_a6dbdf413372949b: function(arg0) {
const ret = getObject(arg0).maxComputeWorkgroupSizeY;
return ret;
},
__wbg_maxComputeWorkgroupSizeZ_40ec8315d6a923ec: function(arg0) {
const ret = getObject(arg0).maxComputeWorkgroupSizeZ;
return ret;
},
__wbg_maxComputeWorkgroupStorageSize_d0d1d2e746e81bcf: function(arg0) {
const ret = getObject(arg0).maxComputeWorkgroupStorageSize;
return ret;
},
__wbg_maxComputeWorkgroupsPerDimension_61b16abcf0d80b79: function(arg0) {
const ret = getObject(arg0).maxComputeWorkgroupsPerDimension;
return ret;
},
__wbg_maxDynamicStorageBuffersPerPipelineLayout_797d17e6e6944fdb: function(arg0) {
const ret = getObject(arg0).maxDynamicStorageBuffersPerPipelineLayout;
return ret;
},
__wbg_maxDynamicUniformBuffersPerPipelineLayout_edb82f86942b7949: function(arg0) {
const ret = getObject(arg0).maxDynamicUniformBuffersPerPipelineLayout;
return ret;
},
__wbg_maxInterStageShaderVariables_908ab3a923f07870: function(arg0) {
const ret = getObject(arg0).maxInterStageShaderVariables;
return ret;
},
__wbg_maxSampledTexturesPerShaderStage_191dbad7e2506090: function(arg0) {
const ret = getObject(arg0).maxSampledTexturesPerShaderStage;
return ret;
},
__wbg_maxSamplersPerShaderStage_cf1a5d29de6387c1: function(arg0) {
const ret = getObject(arg0).maxSamplersPerShaderStage;
return ret;
},
__wbg_maxStorageBufferBindingSize_6c66dbb2e10b3ebf: function(arg0) {
const ret = getObject(arg0).maxStorageBufferBindingSize;
return ret;
},
__wbg_maxStorageBuffersPerShaderStage_e9cde31564b6860e: function(arg0) {
const ret = getObject(arg0).maxStorageBuffersPerShaderStage;
return ret;
},
__wbg_maxStorageTexturesPerShaderStage_80c81f127106f576: function(arg0) {
const ret = getObject(arg0).maxStorageTexturesPerShaderStage;
return ret;
},
__wbg_maxTextureArrayLayers_2315e52a2a6ad4f6: function(arg0) {
const ret = getObject(arg0).maxTextureArrayLayers;
return ret;
},
__wbg_maxTextureDimension1D_8adabbb69e668b5d: function(arg0) {
const ret = getObject(arg0).maxTextureDimension1D;
return ret;
},
__wbg_maxTextureDimension2D_9023132dcda08d76: function(arg0) {
const ret = getObject(arg0).maxTextureDimension2D;
return ret;
},
__wbg_maxTextureDimension3D_bb2e13eec8c6a78b: function(arg0) {
const ret = getObject(arg0).maxTextureDimension3D;
return ret;
},
__wbg_maxUniformBufferBindingSize_825882c54699eb99: function(arg0) {
const ret = getObject(arg0).maxUniformBufferBindingSize;
return ret;
},
__wbg_maxUniformBuffersPerShaderStage_5b1f83edc54e5013: function(arg0) {
const ret = getObject(arg0).maxUniformBuffersPerShaderStage;
return ret;
},
__wbg_maxVertexAttributes_a026b2a337f0bdd5: function(arg0) {
const ret = getObject(arg0).maxVertexAttributes;
return ret;
},
__wbg_maxVertexBufferArrayStride_ba288c75efda40ac: function(arg0) {
const ret = getObject(arg0).maxVertexBufferArrayStride;
return ret;
},
__wbg_maxVertexBuffers_b40d07717d2856fd: function(arg0) {
const ret = getObject(arg0).maxVertexBuffers;
return ret;
},
__wbg_media_3bfdae220dc02e0e: function(arg0, arg1) {
const ret = getObject(arg1).media;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_message_31dd74b6690b5316: function(arg0, arg1) {
const ret = getObject(arg1).message;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_metaKey_9c3be2ab835b0148: function(arg0) {
const ret = getObject(arg0).metaKey;
return ret;
},
__wbg_metaKey_fb78da4d237d5bbb: function(arg0) {
const ret = getObject(arg0).metaKey;
return ret;
},
__wbg_minStorageBufferOffsetAlignment_2c84ffed8659a936: function(arg0) {
const ret = getObject(arg0).minStorageBufferOffsetAlignment;
return ret;
},
__wbg_minUniformBufferOffsetAlignment_35a3aa8f239bba4a: function(arg0) {
const ret = getObject(arg0).minUniformBufferOffsetAlignment;
return ret;
},
__wbg_movementX_b1d3c3973679d356: function(arg0) {
const ret = getObject(arg0).movementX;
return ret;
},
__wbg_movementY_ec06af437dd2f47b: function(arg0) {
const ret = getObject(arg0).movementY;
return ret;
},
__wbg_music_08cc488518c0f8c7: function(arg0, arg1) {
lelelilo.music(arg0, arg1);
},
__wbg_navigator_2156486643462a87: function(arg0) {
const ret = getObject(arg0).navigator;
return addHeapObject(ret);
},
__wbg_navigator_c9bce48d4b578c9c: function(arg0) {
const ret = getObject(arg0).navigator;
return addHeapObject(ret);
},
__wbg_new_1a8d2827bd9e1a2e: function() { return handleError(function (arg0) {
const ret = new ResizeObserver(getObject(arg0));
return addHeapObject(ret);
}, arguments); },
__wbg_new_227d7c05414eb861: function() {
const ret = new Error();
return addHeapObject(ret);
},
__wbg_new_2e41357094e99294: function() { return handleError(function () {
const ret = new AbortController();
return addHeapObject(ret);
}, arguments); },
__wbg_new_5fd217af39c6e0ba: function() { return handleError(function (arg0, arg1) {
const ret = new Worker(getStringFromWasm0(arg0, arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_new_617a8cdb8bb1130e: function() {
const ret = new Object();
return addHeapObject(ret);
},
__wbg_new_a217df4351db4b9b: function() { return handleError(function (arg0, arg1) {
const ret = new OffscreenCanvas(arg0 >>> 0, arg1 >>> 0);
return addHeapObject(ret);
}, arguments); },
__wbg_new_b5c815b5c2a0cb68: function() { return handleError(function (arg0, arg1) {
const ret = new Event(getStringFromWasm0(arg0, arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_new_ee2291f50781bf1d: function() {
const ret = new Array();
return addHeapObject(ret);
},
__wbg_new_ee8cb715333f443d: function() { return handleError(function (arg0) {
const ret = new IntersectionObserver(getObject(arg0));
return addHeapObject(ret);
}, arguments); },
__wbg_new_f97660d755e411e8: function() { return handleError(function () {
const ret = new MessageChannel();
return addHeapObject(ret);
}, arguments); },
__wbg_new_from_slice_9a868026ffa4208a: function(arg0, arg1) {
const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
return addHeapObject(ret);
},
__wbg_new_from_slice_ca6ad97db1f4779a: function(arg0, arg1) {
const ret = new Float32Array(getArrayF32FromWasm0(arg0, arg1));
return addHeapObject(ret);
},
__wbg_new_typed_689a3a281a8d4da6: function() {
const ret = new Object();
return addHeapObject(ret);
},
__wbg_new_with_byte_offset_and_length_2f5d7fc2a828b74d: function(arg0, arg1, arg2) {
const ret = new Uint8Array(getObject(arg0), arg1 >>> 0, arg2 >>> 0);
return addHeapObject(ret);
},
__wbg_new_with_event_init_dict_536cb65c14ffc56b: function() { return handleError(function (arg0, arg1, arg2) {
const ret = new CustomEvent(getStringFromWasm0(arg0, arg1), getObject(arg2));
return addHeapObject(ret);
}, arguments); },
__wbg_new_with_str_sequence_and_options_e6f31745d4b2e5e4: function() { return handleError(function (arg0, arg1) {
const ret = new Blob(getObject(arg0), getObject(arg1));
return addHeapObject(ret);
}, arguments); },
__wbg_now_e7c6795a7f81e10f: function(arg0) {
const ret = getObject(arg0).now();
return ret;
},
__wbg_observe_d2ab4bf2d4e8bf9b: function(arg0, arg1) {
getObject(arg0).observe(getObject(arg1));
},
__wbg_observe_d2d34ca6fcb958b1: function(arg0, arg1, arg2) {
getObject(arg0).observe(getObject(arg1), getObject(arg2));
},
__wbg_observe_fa02ec4710cff1db: function(arg0, arg1) {
getObject(arg0).observe(getObject(arg1));
},
__wbg_of_20798cb14708764f: function(arg0, arg1) {
const ret = Array.of(getObject(arg0), getObject(arg1));
return addHeapObject(ret);
},
__wbg_of_d5dbecdc59e02e34: function(arg0) {
const ret = Array.of(getObject(arg0));
return addHeapObject(ret);
},
__wbg_offsetX_a9bf2ea7f0575ac9: function(arg0) {
const ret = getObject(arg0).offsetX;
return ret;
},
__wbg_offsetY_10e5433a1bbd4c01: function(arg0) {
const ret = getObject(arg0).offsetY;
return ret;
},
__wbg_onSubmittedWorkDone_f62945abb48d8a84: function(arg0) {
const ret = getObject(arg0).onSubmittedWorkDone();
return addHeapObject(ret);
},
__wbg_performance_3fcf6e32a7e1ed0a: function(arg0) {
const ret = getObject(arg0).performance;
return addHeapObject(ret);
},
__wbg_persisted_038d43540fccd34a: function(arg0) {
const ret = getObject(arg0).persisted;
return ret;
},
__wbg_play_2d9b55902fc4c538: function(arg0, arg1, arg2, arg3, arg4, arg5) {
lelelilo.play(arg0 >>> 0, arg1 >>> 0, arg2, arg3, arg4, arg5);
},
__wbg_play_3997a1be51d27925: function(arg0) {
getObject(arg0).play();
},
__wbg_pointerId_1b91f6b6c8f92501: function(arg0) {
const ret = getObject(arg0).pointerId;
return ret;
},
__wbg_pointerType_2e8b8270da489520: function(arg0, arg1) {
const ret = getObject(arg1).pointerType;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_popErrorScope_cc6d6ccf22baf4b0: function(arg0) {
const ret = getObject(arg0).popErrorScope();
return addHeapObject(ret);
},
__wbg_port1_718928268b017304: function(arg0) {
const ret = getObject(arg0).port1;
return addHeapObject(ret);
},
__wbg_port2_f2ea9f295ec8b74c: function(arg0) {
const ret = getObject(arg0).port2;
return addHeapObject(ret);
},
__wbg_postMessage_4d10fecc13a4ee77: function() { return handleError(function (arg0, arg1, arg2) {
getObject(arg0).postMessage(getObject(arg1), getObject(arg2));
}, arguments); },
__wbg_postMessage_a6f2014b8b722172: function() { return handleError(function (arg0, arg1) {
getObject(arg0).postMessage(getObject(arg1));
}, arguments); },
__wbg_postTask_e2439afddcdfbb55: function(arg0, arg1, arg2) {
const ret = getObject(arg0).postTask(getObject(arg1), getObject(arg2));
return addHeapObject(ret);
},
__wbg_pressure_0f845ab1b47c1eb9: function(arg0) {
const ret = getObject(arg0).pressure;
return ret;
},
__wbg_preventDefault_af59afb0f0a02e20: function(arg0) {
getObject(arg0).preventDefault();
},
__wbg_prototype_0d5bb2023db3bcfc: function() {
const ret = ResizeObserverEntry.prototype;
return addHeapObject(ret);
},
__wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), getObject(arg2));
},
__wbg_pushErrorScope_efdacf97dcba3b94: function(arg0, arg1) {
getObject(arg0).pushErrorScope(__wbindgen_enum_GpuErrorFilter[arg1]);
},
__wbg_push_2baf45db356cf468: function(arg0, arg1) {
const ret = getObject(arg0).push(getObject(arg1));
return ret;
},
__wbg_querySelectorAll_6aebfe3df1fb2014: function() { return handleError(function (arg0, arg1, arg2) {
const ret = getObject(arg0).querySelectorAll(getStringFromWasm0(arg1, arg2));
return addHeapObject(ret);
}, arguments); },
__wbg_queueMicrotask_9833f9a49df95a49: function(arg0) {
const ret = getObject(arg0).queueMicrotask;
return addHeapObject(ret);
},
__wbg_queueMicrotask_a72f977e97f23c5f: function(arg0) {
queueMicrotask(getObject(arg0));
},
__wbg_queueMicrotask_fdc081968db386e0: function(arg0, arg1) {
getObject(arg0).queueMicrotask(getObject(arg1));
},
__wbg_queue_6e272de986f8f6fc: function(arg0) {
const ret = getObject(arg0).queue;
return addHeapObject(ret);
},
__wbg_removeEventListener_6e68185345978771: function() { return handleError(function (arg0, arg1, arg2, arg3) {
getObject(arg0).removeEventListener(getStringFromWasm0(arg1, arg2), getObject(arg3));
}, arguments); },
__wbg_removeListener_e7261bf1b79d5692: function() { return handleError(function (arg0, arg1) {
getObject(arg0).removeListener(getObject(arg1));
}, arguments); },
__wbg_removeProperty_13c9429e04312477: function() { return handleError(function (arg0, arg1, arg2, arg3) {
const ret = getObject(arg1).removeProperty(getStringFromWasm0(arg2, arg3));
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
}, arguments); },
__wbg_repeat_8e70ccf8a9875d04: function(arg0) {
const ret = getObject(arg0).repeat;
return ret;
},
__wbg_requestAdapter_b725cba92e32c4ce: function(arg0, arg1) {
const ret = getObject(arg0).requestAdapter(getObject(arg1));
return addHeapObject(ret);
},
__wbg_requestAnimationFrame_7b526ab7aa550c74: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).requestAnimationFrame(getObject(arg1));
return ret;
}, arguments); },
__wbg_requestDevice_45bc1149c3b98eaf: function(arg0, arg1) {
const ret = getObject(arg0).requestDevice(getObject(arg1));
return addHeapObject(ret);
},
__wbg_requestFullscreen_3f16e43f398ce624: function(arg0) {
const ret = getObject(arg0).requestFullscreen();
return addHeapObject(ret);
},
__wbg_requestFullscreen_b977a3a0697e883c: function(arg0) {
const ret = getObject(arg0).requestFullscreen;
return addHeapObject(ret);
},
__wbg_requestIdleCallback_2a136f121a6ba8d4: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).requestIdleCallback(getObject(arg1));
return ret;
}, arguments); },
__wbg_requestIdleCallback_3689e3e38f6cfc02: function(arg0) {
const ret = getObject(arg0).requestIdleCallback;
return addHeapObject(ret);
},
__wbg_resolve_0076e10020304ede: function(arg0) {
const ret = Promise.resolve(getObject(arg0));
return addHeapObject(ret);
},
__wbg_revokeObjectURL_479ff72c2d109d80: function() { return handleError(function (arg0, arg1) {
URL.revokeObjectURL(getStringFromWasm0(arg0, arg1));
}, arguments); },
__wbg_save_4ad4256a6eb4cf9c: function(arg0, arg1, arg2) {
lelelilo.save(getStringFromWasm0(arg0, arg1), arg2 >>> 0);
},
__wbg_saved_29edf6a8a73b247d: function(arg0) {
const ret = lelelilo.saved();
var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
var len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_say_a1955b921e13bc5f: function(arg0, arg1, arg2, arg3) {
lelelilo.say(getStringFromWasm0(arg0, arg1), arg2, arg3);
},
__wbg_scheduler_a17d41c9c822fc26: function(arg0) {
const ret = getObject(arg0).scheduler;
return addHeapObject(ret);
},
__wbg_scheduler_b35fe73ba70e89cc: function(arg0) {
const ret = getObject(arg0).scheduler;
return addHeapObject(ret);
},
__wbg_search_31c06ba77ebf51f4: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg1).search;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
}, arguments); },
__wbg_setAttribute_9e7d603908f63705: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
getObject(arg0).setAttribute(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
}, arguments); },
__wbg_setBindGroup_c3a39fd8d0149600: function(arg0, arg1, arg2) {
getObject(arg0).setBindGroup(arg1 >>> 0, getObject(arg2));
},
__wbg_setBindGroup_e94a2cd341685dbc: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
getObject(arg0).setBindGroup(arg1 >>> 0, getObject(arg2), getArrayU32FromWasm0(arg3, arg4), arg5, arg6 >>> 0);
}, arguments); },
__wbg_setIndexBuffer_1872a074063dc4d2: function(arg0, arg1, arg2, arg3, arg4) {
getObject(arg0).setIndexBuffer(getObject(arg1), __wbindgen_enum_GpuIndexFormat[arg2], arg3, arg4);
},
__wbg_setIndexBuffer_aedf623fb7587665: function(arg0, arg1, arg2, arg3) {
getObject(arg0).setIndexBuffer(getObject(arg1), __wbindgen_enum_GpuIndexFormat[arg2], arg3);
},
__wbg_setPipeline_823fe7d48236b840: function(arg0, arg1) {
getObject(arg0).setPipeline(getObject(arg1));
},
__wbg_setPointerCapture_a53e23b7bccef290: function() { return handleError(function (arg0, arg1) {
getObject(arg0).setPointerCapture(arg1);
}, arguments); },
__wbg_setProperty_097bc3d55ce44513: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
getObject(arg0).setProperty(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
}, arguments); },
__wbg_setTimeout_78f3ff5ac3675dc6: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg0).setTimeout(getObject(arg1));
return ret;
}, arguments); },
__wbg_setTimeout_db7bbc18a17e152a: function() { return handleError(function (arg0, arg1, arg2) {
const ret = getObject(arg0).setTimeout(getObject(arg1), arg2);
return ret;
}, arguments); },
__wbg_setVertexBuffer_6cb9f5432f1462e2: function(arg0, arg1, arg2, arg3, arg4) {
getObject(arg0).setVertexBuffer(arg1 >>> 0, getObject(arg2), arg3, arg4);
},
__wbg_setVertexBuffer_ff00b7e9bfd9257d: function(arg0, arg1, arg2, arg3) {
getObject(arg0).setVertexBuffer(arg1 >>> 0, getObject(arg2), arg3);
},
__wbg_set_145a351398b48c65: function() { return handleError(function (arg0, arg1, arg2) {
const ret = Reflect.set(getObject(arg0), getObject(arg1), getObject(arg2));
return ret;
}, arguments); },
__wbg_set_34d08fd992d43d61: function(arg0, arg1, arg2) {
getObject(arg0).set(getObject(arg1), arg2 >>> 0);
},
__wbg_set_a_1fdf746cc2b8222e: function(arg0, arg1) {
getObject(arg0).a = arg1;
},
__wbg_set_access_d85c61c63a8f0054: function(arg0, arg1) {
getObject(arg0).access = __wbindgen_enum_GpuStorageTextureAccess[arg1];
},
__wbg_set_address_mode_u_422d09a7c7c6808b: function(arg0, arg1) {
getObject(arg0).addressModeU = __wbindgen_enum_GpuAddressMode[arg1];
},
__wbg_set_address_mode_v_995b8eaecea12eb2: function(arg0, arg1) {
getObject(arg0).addressModeV = __wbindgen_enum_GpuAddressMode[arg1];
},
__wbg_set_address_mode_w_3d44c8d95e17713b: function(arg0, arg1) {
getObject(arg0).addressModeW = __wbindgen_enum_GpuAddressMode[arg1];
},
__wbg_set_alpha_9f269bbd6ece367d: function(arg0, arg1) {
getObject(arg0).alpha = getObject(arg1);
},
__wbg_set_alpha_mode_64fac09c2c8ce2a3: function(arg0, arg1) {
getObject(arg0).alphaMode = __wbindgen_enum_GpuCanvasAlphaMode[arg1];
},
__wbg_set_alpha_to_coverage_enabled_325bc46f0e28d1e1: function(arg0, arg1) {
getObject(arg0).alphaToCoverageEnabled = arg1 !== 0;
},
__wbg_set_array_layer_count_bffa36fc24b79df0: function(arg0, arg1) {
getObject(arg0).arrayLayerCount = arg1 >>> 0;
},
__wbg_set_array_stride_f64_6aa9b1b64c512846: function(arg0, arg1) {
getObject(arg0).arrayStride = arg1;
},
__wbg_set_aspect_27f3eed305bd8169: function(arg0, arg1) {
getObject(arg0).aspect = __wbindgen_enum_GpuTextureAspect[arg1];
},
__wbg_set_aspect_f5a98aa400a5a3a5: function(arg0, arg1) {
getObject(arg0).aspect = __wbindgen_enum_GpuTextureAspect[arg1];
},
__wbg_set_attributes_bf0350bfb0e148d9: function(arg0, arg1, arg2) {
getObject(arg0).attributes = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_b_f3fe26f326729156: function(arg0, arg1) {
getObject(arg0).b = arg1;
},
__wbg_set_base_array_layer_343a636d6599095b: function(arg0, arg1) {
getObject(arg0).baseArrayLayer = arg1 >>> 0;
},
__wbg_set_base_mip_level_15a401680a308b29: function(arg0, arg1) {
getObject(arg0).baseMipLevel = arg1 >>> 0;
},
__wbg_set_beginning_of_pass_write_index_be1b8c649beccb0d: function(arg0, arg1) {
getObject(arg0).beginningOfPassWriteIndex = arg1 >>> 0;
},
__wbg_set_bind_group_layouts_3586ff59b180c6f6: function(arg0, arg1, arg2) {
getObject(arg0).bindGroupLayouts = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_binding_5c2fb74e9df71acc: function(arg0, arg1) {
getObject(arg0).binding = arg1 >>> 0;
},
__wbg_set_binding_dd48e769b9abd49c: function(arg0, arg1) {
getObject(arg0).binding = arg1 >>> 0;
},
__wbg_set_blend_06a2cc3d12d05417: function(arg0, arg1) {
getObject(arg0).blend = getObject(arg1);
},
__wbg_set_box_921bf38648f10dfe: function(arg0, arg1) {
getObject(arg0).box = __wbindgen_enum_ResizeObserverBoxOptions[arg1];
},
__wbg_set_buffer_3446218584f17583: function(arg0, arg1) {
getObject(arg0).buffer = getObject(arg1);
},
__wbg_set_buffer_5864a82d136d63c4: function(arg0, arg1) {
getObject(arg0).buffer = getObject(arg1);
},
__wbg_set_buffer_9924a87f5165fce6: function(arg0, arg1) {
getObject(arg0).buffer = getObject(arg1);
},
__wbg_set_buffers_b16f472e92a88793: function(arg0, arg1, arg2) {
getObject(arg0).buffers = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_bytes_per_row_28510a23c97e58c2: function(arg0, arg1) {
getObject(arg0).bytesPerRow = arg1 >>> 0;
},
__wbg_set_bytes_per_row_f10b686e747d43b0: function(arg0, arg1) {
getObject(arg0).bytesPerRow = arg1 >>> 0;
},
__wbg_set_clear_value_gpu_color_dict_99021f5e376737f8: function(arg0, arg1) {
getObject(arg0).clearValue = getObject(arg1);
},
__wbg_set_code_e21341a422769059: function(arg0, arg1, arg2) {
getObject(arg0).code = getStringFromWasm0(arg1, arg2);
},
__wbg_set_color_52712a5762e024a5: function(arg0, arg1) {
getObject(arg0).color = getObject(arg1);
},
__wbg_set_color_attachments_5f259d10d3f3ccb9: function(arg0, arg1, arg2) {
getObject(arg0).colorAttachments = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_compare_3bf121787fa29957: function(arg0, arg1) {
getObject(arg0).compare = __wbindgen_enum_GpuCompareFunction[arg1];
},
__wbg_set_compare_8dfcf70fcd8cfb94: function(arg0, arg1) {
getObject(arg0).compare = __wbindgen_enum_GpuCompareFunction[arg1];
},
__wbg_set_count_7d1a50f691560ead: function(arg0, arg1) {
getObject(arg0).count = arg1 >>> 0;
},
__wbg_set_cull_mode_7adceafd1445c2a6: function(arg0, arg1) {
getObject(arg0).cullMode = __wbindgen_enum_GpuCullMode[arg1];
},
__wbg_set_depth_bias_2ff83b7698756d98: function(arg0, arg1) {
getObject(arg0).depthBias = arg1;
},
__wbg_set_depth_bias_clamp_c47db91f0dc154bc: function(arg0, arg1) {
getObject(arg0).depthBiasClamp = arg1;
},
__wbg_set_depth_bias_slope_scale_1d54ca553d61de73: function(arg0, arg1) {
getObject(arg0).depthBiasSlopeScale = arg1;
},
__wbg_set_depth_clear_value_6d54e630021b8d0a: function(arg0, arg1) {
getObject(arg0).depthClearValue = arg1;
},
__wbg_set_depth_compare_7907c518ffb9c07a: function(arg0, arg1) {
getObject(arg0).depthCompare = __wbindgen_enum_GpuCompareFunction[arg1];
},
__wbg_set_depth_fail_op_287eae3d77fec685: function(arg0, arg1) {
getObject(arg0).depthFailOp = __wbindgen_enum_GpuStencilOperation[arg1];
},
__wbg_set_depth_load_op_66e18cce0adc6d04: function(arg0, arg1) {
getObject(arg0).depthLoadOp = __wbindgen_enum_GpuLoadOp[arg1];
},
__wbg_set_depth_or_array_layers_b977da6f11e5640d: function(arg0, arg1) {
getObject(arg0).depthOrArrayLayers = arg1 >>> 0;
},
__wbg_set_depth_read_only_9107ee4dd8709efb: function(arg0, arg1) {
getObject(arg0).depthReadOnly = arg1 !== 0;
},
__wbg_set_depth_stencil_9789642fce399621: function(arg0, arg1) {
getObject(arg0).depthStencil = getObject(arg1);
},
__wbg_set_depth_stencil_attachment_42e5e53fa0739216: function(arg0, arg1) {
getObject(arg0).depthStencilAttachment = getObject(arg1);
},
__wbg_set_depth_store_op_be93b0ac5d45803f: function(arg0, arg1) {
getObject(arg0).depthStoreOp = __wbindgen_enum_GpuStoreOp[arg1];
},
__wbg_set_depth_write_enabled_ae5d4ffd893432e4: function(arg0, arg1) {
getObject(arg0).depthWriteEnabled = arg1 !== 0;
},
__wbg_set_detail_69a5bfecc90520f4: function(arg0, arg1) {
getObject(arg0).detail = getObject(arg1);
},
__wbg_set_device_603f685db59c1649: function(arg0, arg1) {
getObject(arg0).device = getObject(arg1);
},
__wbg_set_dimension_13da043f59bc977f: function(arg0, arg1) {
getObject(arg0).dimension = __wbindgen_enum_GpuTextureViewDimension[arg1];
},
__wbg_set_dimension_443383e1f360a896: function(arg0, arg1) {
getObject(arg0).dimension = __wbindgen_enum_GpuTextureDimension[arg1];
},
__wbg_set_dst_factor_16e250bd2f5f8a77: function(arg0, arg1) {
getObject(arg0).dstFactor = __wbindgen_enum_GpuBlendFactor[arg1];
},
__wbg_set_end_of_pass_write_index_61a9cd23380259bd: function(arg0, arg1) {
getObject(arg0).endOfPassWriteIndex = arg1 >>> 0;
},
__wbg_set_entries_7dfa89a00bdff489: function(arg0, arg1, arg2) {
getObject(arg0).entries = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_entries_f60b26345b2c7977: function(arg0, arg1, arg2) {
getObject(arg0).entries = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_entry_point_40a004953671c1a0: function(arg0, arg1, arg2) {
getObject(arg0).entryPoint = getStringFromWasm0(arg1, arg2);
},
__wbg_set_entry_point_571795ff6bd3e5bc: function(arg0, arg1, arg2) {
getObject(arg0).entryPoint = getStringFromWasm0(arg1, arg2);
},
__wbg_set_external_texture_bdd5ebdc331c0d06: function(arg0, arg1) {
getObject(arg0).externalTexture = getObject(arg1);
},
__wbg_set_fail_op_dcbcb832b22acb0d: function(arg0, arg1) {
getObject(arg0).failOp = __wbindgen_enum_GpuStencilOperation[arg1];
},
__wbg_set_format_4ae9d5555ecce919: function(arg0, arg1) {
getObject(arg0).format = __wbindgen_enum_GpuTextureFormat[arg1];
},
__wbg_set_format_5444425dee1be1ea: function(arg0, arg1) {
getObject(arg0).format = __wbindgen_enum_GpuTextureFormat[arg1];
},
__wbg_set_format_586edf6514c11751: function(arg0, arg1) {
getObject(arg0).format = __wbindgen_enum_GpuTextureFormat[arg1];
},
__wbg_set_format_617abf73e2d5bc21: function(arg0, arg1) {
getObject(arg0).format = __wbindgen_enum_GpuTextureFormat[arg1];
},
__wbg_set_format_9272f72a7f2c0700: function(arg0, arg1) {
getObject(arg0).format = __wbindgen_enum_GpuTextureFormat[arg1];
},
__wbg_set_format_d607f5bd6106e2fc: function(arg0, arg1) {
getObject(arg0).format = __wbindgen_enum_GpuVertexFormat[arg1];
},
__wbg_set_format_d916525ae7d18e88: function(arg0, arg1) {
getObject(arg0).format = __wbindgen_enum_GpuTextureFormat[arg1];
},
__wbg_set_fragment_788168872bc7434a: function(arg0, arg1) {
getObject(arg0).fragment = getObject(arg1);
},
__wbg_set_front_face_ab616b7a790ea568: function(arg0, arg1) {
getObject(arg0).frontFace = __wbindgen_enum_GpuFrontFace[arg1];
},
__wbg_set_g_b5ea7c69d5f86113: function(arg0, arg1) {
getObject(arg0).g = arg1;
},
__wbg_set_has_dynamic_offset_ccafd64f17d0552b: function(arg0, arg1) {
getObject(arg0).hasDynamicOffset = arg1 !== 0;
},
__wbg_set_height_1c5337b96202bcec: function(arg0, arg1) {
getObject(arg0).height = arg1 >>> 0;
},
__wbg_set_height_c9789c1c77eaedff: function(arg0, arg1) {
getObject(arg0).height = arg1 >>> 0;
},
__wbg_set_height_fde391767df1ce27: function(arg0, arg1) {
getObject(arg0).height = arg1 >>> 0;
},
__wbg_set_label_1804369b72a4e735: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_346bf11b8ec29fea: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_3ac34d6a447c14b6: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_48cf960febfa9f8b: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_4ff277997e6b21ec: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_59ba23a4c997818b: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_5bd53d250b9493ed: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_83d1c79a73f44a36: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_8a971b985701494c: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_8bef035fed27f91a: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_951186a6d8fcd032: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_ec5af0e2c24eb6d3: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_label_fe4b30a50c9ac9c2: function(arg0, arg1, arg2) {
getObject(arg0).label = getStringFromWasm0(arg1, arg2);
},
__wbg_set_layout_75642eb58293c075: function(arg0, arg1) {
getObject(arg0).layout = getObject(arg1);
},
__wbg_set_layout_94658faf9a0be06d: function(arg0, arg1) {
getObject(arg0).layout = getObject(arg1);
},
__wbg_set_layout_gpu_auto_layout_mode_4ee68bed4b80a76e: function(arg0, arg1) {
getObject(arg0).layout = __wbindgen_enum_GpuAutoLayoutMode[arg1];
},
__wbg_set_load_op_18749bb4ddd7ea87: function(arg0, arg1) {
getObject(arg0).loadOp = __wbindgen_enum_GpuLoadOp[arg1];
},
__wbg_set_lod_max_clamp_fef0518bc3ead2d3: function(arg0, arg1) {
getObject(arg0).lodMaxClamp = arg1;
},
__wbg_set_lod_min_clamp_350395dcc004a30c: function(arg0, arg1) {
getObject(arg0).lodMinClamp = arg1;
},
__wbg_set_mag_filter_dcaf3efc70dadf8b: function(arg0, arg1) {
getObject(arg0).magFilter = __wbindgen_enum_GpuFilterMode[arg1];
},
__wbg_set_mapped_at_creation_f771fc107b1310a5: function(arg0, arg1) {
getObject(arg0).mappedAtCreation = arg1 !== 0;
},
__wbg_set_mask_7963aed8bfc37ee8: function(arg0, arg1) {
getObject(arg0).mask = arg1 >>> 0;
},
__wbg_set_max_anisotropy_a5ad085256586d87: function(arg0, arg1) {
getObject(arg0).maxAnisotropy = arg1;
},
__wbg_set_min_binding_size_f64_74baaf5086ba50e2: function(arg0, arg1) {
getObject(arg0).minBindingSize = arg1;
},
__wbg_set_min_filter_d78cdacbc0f7dd89: function(arg0, arg1) {
getObject(arg0).minFilter = __wbindgen_enum_GpuFilterMode[arg1];
},
__wbg_set_mip_level_60bb0b4f30d8147f: function(arg0, arg1) {
getObject(arg0).mipLevel = arg1 >>> 0;
},
__wbg_set_mip_level_count_05d78552d6bb9c0b: function(arg0, arg1) {
getObject(arg0).mipLevelCount = arg1 >>> 0;
},
__wbg_set_mip_level_count_7be98f67608cff20: function(arg0, arg1) {
getObject(arg0).mipLevelCount = arg1 >>> 0;
},
__wbg_set_mipmap_filter_eed32e31e8eb5a81: function(arg0, arg1) {
getObject(arg0).mipmapFilter = __wbindgen_enum_GpuMipmapFilterMode[arg1];
},
__wbg_set_mode_cd0f311d22e1087e: function(arg0, arg1) {
getObject(arg0).mode = __wbindgen_enum_GpuCanvasToneMappingMode[arg1];
},
__wbg_set_module_131df59380b6a8c1: function(arg0, arg1) {
getObject(arg0).module = getObject(arg1);
},
__wbg_set_module_4626f14c145a0bee: function(arg0, arg1) {
getObject(arg0).module = getObject(arg1);
},
__wbg_set_multisample_95e56b50ee346453: function(arg0, arg1) {
getObject(arg0).multisample = getObject(arg1);
},
__wbg_set_multisampled_82f133b97717fed0: function(arg0, arg1) {
getObject(arg0).multisampled = arg1 !== 0;
},
__wbg_set_offset_f64_1c83d63507cbf743: function(arg0, arg1) {
getObject(arg0).offset = arg1;
},
__wbg_set_offset_f64_a2781064c004de37: function(arg0, arg1) {
getObject(arg0).offset = arg1;
},
__wbg_set_offset_f64_b9040b7b4b3b58ef: function(arg0, arg1) {
getObject(arg0).offset = arg1;
},
__wbg_set_offset_f64_f6c19c7eab3139c3: function(arg0, arg1) {
getObject(arg0).offset = arg1;
},
__wbg_set_onmessage_870d468822d40c5b: function(arg0, arg1) {
getObject(arg0).onmessage = getObject(arg1);
},
__wbg_set_onuncapturederror_47c12cc2f5c09a08: function(arg0, arg1) {
getObject(arg0).onuncapturederror = getObject(arg1);
},
__wbg_set_operation_6e3e9951bf90ea60: function(arg0, arg1) {
getObject(arg0).operation = __wbindgen_enum_GpuBlendOperation[arg1];
},
__wbg_set_origin_gpu_origin_3d_dict_bcab737ae5849293: function(arg0, arg1) {
getObject(arg0).origin = getObject(arg1);
},
__wbg_set_pass_op_e450050db694810b: function(arg0, arg1) {
getObject(arg0).passOp = __wbindgen_enum_GpuStencilOperation[arg1];
},
__wbg_set_power_preference_08fe83a5eadb70d0: function(arg0, arg1) {
getObject(arg0).powerPreference = __wbindgen_enum_GpuPowerPreference[arg1];
},
__wbg_set_primitive_c7b06d4b7e532d79: function(arg0, arg1) {
getObject(arg0).primitive = getObject(arg1);
},
__wbg_set_query_set_ec44c9644d5fb7aa: function(arg0, arg1) {
getObject(arg0).querySet = getObject(arg1);
},
__wbg_set_r_f315342365057bfd: function(arg0, arg1) {
getObject(arg0).r = arg1;
},
__wbg_set_required_features_a03feb65576a939d: function(arg0, arg1, arg2) {
getObject(arg0).requiredFeatures = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_required_limits_715c4f61cab45cbd: function(arg0, arg1) {
getObject(arg0).requiredLimits = getObject(arg1);
},
__wbg_set_resolve_target_gpu_texture_view_596d364279303c36: function(arg0, arg1) {
getObject(arg0).resolveTarget = getObject(arg1);
},
__wbg_set_resource_8535e18d45831050: function(arg0, arg1) {
getObject(arg0).resource = getObject(arg1);
},
__wbg_set_resource_gpu_buffer_binding_5450144e7744c01d: function(arg0, arg1) {
getObject(arg0).resource = getObject(arg1);
},
__wbg_set_resource_gpu_texture_view_18f08044da0f00bb: function(arg0, arg1) {
getObject(arg0).resource = getObject(arg1);
},
__wbg_set_rows_per_image_7cf25f1f6da0dbf0: function(arg0, arg1) {
getObject(arg0).rowsPerImage = arg1 >>> 0;
},
__wbg_set_rows_per_image_f0ef9ca1a165cd40: function(arg0, arg1) {
getObject(arg0).rowsPerImage = arg1 >>> 0;
},
__wbg_set_sample_count_2698a73135c00d4c: function(arg0, arg1) {
getObject(arg0).sampleCount = arg1 >>> 0;
},
__wbg_set_sample_type_18ebe049de8b818f: function(arg0, arg1) {
getObject(arg0).sampleType = __wbindgen_enum_GpuTextureSampleType[arg1];
},
__wbg_set_sampler_5d6e781457aaf9ac: function(arg0, arg1) {
getObject(arg0).sampler = getObject(arg1);
},
__wbg_set_shader_location_1aa266e5091a4621: function(arg0, arg1) {
getObject(arg0).shaderLocation = arg1 >>> 0;
},
__wbg_set_size_f64_1de16d25a7c2d7db: function(arg0, arg1) {
getObject(arg0).size = arg1;
},
__wbg_set_size_f64_6db4344b19dff88b: function(arg0, arg1) {
getObject(arg0).size = arg1;
},
__wbg_set_size_gpu_extent_3d_dict_fda5a4953e4d53d2: function(arg0, arg1) {
getObject(arg0).size = getObject(arg1);
},
__wbg_set_src_factor_b9dea09afc88ffb7: function(arg0, arg1) {
getObject(arg0).srcFactor = __wbindgen_enum_GpuBlendFactor[arg1];
},
__wbg_set_stencil_back_e7d5a419c46a2fc7: function(arg0, arg1) {
getObject(arg0).stencilBack = getObject(arg1);
},
__wbg_set_stencil_clear_value_b3fb1a1021fa2bd0: function(arg0, arg1) {
getObject(arg0).stencilClearValue = arg1 >>> 0;
},
__wbg_set_stencil_front_4bfa06cae0a38cf4: function(arg0, arg1) {
getObject(arg0).stencilFront = getObject(arg1);
},
__wbg_set_stencil_load_op_23472dd8295389a5: function(arg0, arg1) {
getObject(arg0).stencilLoadOp = __wbindgen_enum_GpuLoadOp[arg1];
},
__wbg_set_stencil_read_mask_d5e64669f0e42581: function(arg0, arg1) {
getObject(arg0).stencilReadMask = arg1 >>> 0;
},
__wbg_set_stencil_read_only_641c611c5324d3a6: function(arg0, arg1) {
getObject(arg0).stencilReadOnly = arg1 !== 0;
},
__wbg_set_stencil_store_op_2a18c3c02cbdd402: function(arg0, arg1) {
getObject(arg0).stencilStoreOp = __wbindgen_enum_GpuStoreOp[arg1];
},
__wbg_set_stencil_write_mask_3da7a76a556cae24: function(arg0, arg1) {
getObject(arg0).stencilWriteMask = arg1 >>> 0;
},
__wbg_set_step_mode_d92d664d27163aab: function(arg0, arg1) {
getObject(arg0).stepMode = __wbindgen_enum_GpuVertexStepMode[arg1];
},
__wbg_set_storage_texture_dccfcb6d8685a28b: function(arg0, arg1) {
getObject(arg0).storageTexture = getObject(arg1);
},
__wbg_set_store_op_8847746a474253c8: function(arg0, arg1) {
getObject(arg0).storeOp = __wbindgen_enum_GpuStoreOp[arg1];
},
__wbg_set_strip_index_format_7a32ee9bf6f4f18f: function(arg0, arg1) {
getObject(arg0).stripIndexFormat = __wbindgen_enum_GpuIndexFormat[arg1];
},
__wbg_set_targets_53333081ad7283b3: function(arg0, arg1, arg2) {
getObject(arg0).targets = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_texture_60283d5a3509281c: function(arg0, arg1) {
getObject(arg0).texture = getObject(arg1);
},
__wbg_set_texture_893b0a155eac7bb3: function(arg0, arg1) {
getObject(arg0).texture = getObject(arg1);
},
__wbg_set_timestamp_writes_5e040caa4c5ec65c: function(arg0, arg1) {
getObject(arg0).timestampWrites = getObject(arg1);
},
__wbg_set_tone_mapping_ae4cebc9871e0e30: function(arg0, arg1) {
getObject(arg0).toneMapping = getObject(arg1);
},
__wbg_set_topology_b009640c64f39f91: function(arg0, arg1) {
getObject(arg0).topology = __wbindgen_enum_GpuPrimitiveTopology[arg1];
},
__wbg_set_type_87c1847bf338c3cf: function(arg0, arg1) {
getObject(arg0).type = __wbindgen_enum_GpuBufferBindingType[arg1];
},
__wbg_set_type_dcf75b2afa60c694: function(arg0, arg1, arg2) {
getObject(arg0).type = getStringFromWasm0(arg1, arg2);
},
__wbg_set_type_e3051f91e1914ac5: function(arg0, arg1) {
getObject(arg0).type = __wbindgen_enum_GpuSamplerBindingType[arg1];
},
__wbg_set_unclipped_depth_011df4d1ed8c4a83: function(arg0, arg1) {
getObject(arg0).unclippedDepth = arg1 !== 0;
},
__wbg_set_usage_29b8c421aa91de96: function(arg0, arg1) {
getObject(arg0).usage = arg1 >>> 0;
},
__wbg_set_usage_79b5edecf249b5a0: function(arg0, arg1) {
getObject(arg0).usage = arg1 >>> 0;
},
__wbg_set_usage_95369f4e048501d2: function(arg0, arg1) {
getObject(arg0).usage = arg1 >>> 0;
},
__wbg_set_usage_f7fa258e2db2a3be: function(arg0, arg1) {
getObject(arg0).usage = arg1 >>> 0;
},
__wbg_set_vertex_d0c223291efc6077: function(arg0, arg1) {
getObject(arg0).vertex = getObject(arg1);
},
__wbg_set_view_dimension_79c4ba7d05ee0f18: function(arg0, arg1) {
getObject(arg0).viewDimension = __wbindgen_enum_GpuTextureViewDimension[arg1];
},
__wbg_set_view_dimension_c8a3183d873d8457: function(arg0, arg1) {
getObject(arg0).viewDimension = __wbindgen_enum_GpuTextureViewDimension[arg1];
},
__wbg_set_view_formats_382ea2030d170c54: function(arg0, arg1, arg2) {
getObject(arg0).viewFormats = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_view_formats_6fcf6f94ff60bd4c: function(arg0, arg1, arg2) {
getObject(arg0).viewFormats = getArrayJsValueViewFromWasm0(arg1, arg2);
},
__wbg_set_view_gpu_texture_view_3a5332cb959dc2ec: function(arg0, arg1) {
getObject(arg0).view = getObject(arg1);
},
__wbg_set_view_gpu_texture_view_e9f3236d28582143: function(arg0, arg1) {
getObject(arg0).view = getObject(arg1);
},
__wbg_set_visibility_13119ae63ddb4d54: function(arg0, arg1) {
getObject(arg0).visibility = arg1 >>> 0;
},
__wbg_set_width_0ca908d167690992: function(arg0, arg1) {
getObject(arg0).width = arg1 >>> 0;
},
__wbg_set_width_b0e1267db4b196b5: function(arg0, arg1) {
getObject(arg0).width = arg1 >>> 0;
},
__wbg_set_width_c854f1a0cc753050: function(arg0, arg1) {
getObject(arg0).width = arg1 >>> 0;
},
__wbg_set_write_mask_b58f1a07dcba6420: function(arg0, arg1) {
getObject(arg0).writeMask = arg1 >>> 0;
},
__wbg_set_x_c6eb18f8be4cfdfa: function(arg0, arg1) {
getObject(arg0).x = arg1 >>> 0;
},
__wbg_set_y_47ec164aaba8896b: function(arg0, arg1) {
getObject(arg0).y = arg1 >>> 0;
},
__wbg_set_z_bef3955d95557928: function(arg0, arg1) {
getObject(arg0).z = arg1 >>> 0;
},
__wbg_shiftKey_be6d5295ee392b33: function(arg0) {
const ret = getObject(arg0).shiftKey;
return ret;
},
__wbg_shiftKey_ecdc496db72e8a50: function(arg0) {
const ret = getObject(arg0).shiftKey;
return ret;
},
__wbg_signal_e5a49a2d9c65b7f6: function(arg0) {
const ret = getObject(arg0).signal;
return addHeapObject(ret);
},
__wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
const ret = getObject(arg1).stack;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
},
__wbg_start_3ffec68c7a207acd: function(arg0) {
getObject(arg0).start();
},
__wbg_static_accessor_GLOBAL_266715b9d96ba635: function() {
const ret = typeof global === 'undefined' ? null : global;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179: function() {
const ret = typeof globalThis === 'undefined' ? null : globalThis;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_static_accessor_SELF_0b583911f537483a: function() {
const ret = typeof self === 'undefined' ? null : self;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_static_accessor_WINDOW_d7f903d1508cbdc4: function() {
const ret = typeof window === 'undefined' ? null : window;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_style_4bce24230e493a7c: function(arg0) {
const ret = getObject(arg0).style;
return addHeapObject(ret);
},
__wbg_subgroupMaxSize_1317a597b4caba08: function(arg0) {
const ret = getObject(arg0).subgroupMaxSize;
return ret;
},
__wbg_subgroupMinSize_ba60776f25dadbfa: function(arg0) {
const ret = getObject(arg0).subgroupMinSize;
return ret;
},
__wbg_submit_c4379e221512d3fa: function(arg0, arg1, arg2) {
getObject(arg0).submit(getArrayJsValueViewFromWasm0(arg1, arg2));
},
__wbg_then_c949d5a25a4e78f8: function(arg0, arg1, arg2) {
const ret = getObject(arg0).then(getObject(arg1), getObject(arg2));
return addHeapObject(ret);
},
__wbg_then_e71170d78fcf8954: function(arg0, arg1) {
const ret = getObject(arg0).then(getObject(arg1));
return addHeapObject(ret);
},
__wbg_unconfigure_7ca436ff70c0bcc3: function(arg0) {
getObject(arg0).unconfigure();
},
__wbg_unmap_073211b910c6a369: function(arg0) {
getObject(arg0).unmap();
},
__wbg_unobserve_dacc4f2ae056f6c2: function(arg0, arg1) {
getObject(arg0).unobserve(getObject(arg1));
},
__wbg_userAgentData_31b8f893e8977e94: function(arg0) {
const ret = getObject(arg0).userAgentData;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_userAgent_cde4c65cc98db425: function() { return handleError(function (arg0, arg1) {
const ret = getObject(arg1).userAgent;
const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
const len1 = WASM_VECTOR_LEN;
getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
}, arguments); },
__wbg_valueOf_02fd4d101b7553c7: function(arg0) {
const ret = getObject(arg0).valueOf();
return addHeapObject(ret);
},
__wbg_visibilityState_e95a61b3dcd3d0e9: function(arg0) {
const ret = getObject(arg0).visibilityState;
return (__wbindgen_enum_VisibilityState.indexOf(ret) + 1 || 3) - 1;
},
__wbg_volume_638a04c5ac2f304b: function(arg0, arg1) {
lelelilo.volume(arg0, arg1);
},
__wbg_warn_13abc63e0d4b3527: function(arg0) {
console.warn(getObject(arg0));
},
__wbg_webkitFullscreenElement_4055d847f8ff064e: function(arg0) {
const ret = getObject(arg0).webkitFullscreenElement;
return isLikeNone(ret) ? 0 : addHeapObject(ret);
},
__wbg_webkitRequestFullscreen_c4ec4df7be373ffd: function(arg0) {
getObject(arg0).webkitRequestFullscreen();
},
__wbg_width_bf3733dbc880874d: function(arg0) {
const ret = getObject(arg0).width;
return ret;
},
__wbg_writeBuffer_badef58fae6c9543: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5, arg6) {
getObject(arg0).writeBuffer(getObject(arg1), arg2, getArrayU8FromWasm0(arg3, arg4), arg5, arg6);
}, arguments); },
__wbg_writeTexture_4d444c92b271de25: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4, arg5) {
getObject(arg0).writeTexture(getObject(arg1), getArrayU8FromWasm0(arg2, arg3), getObject(arg4), getObject(arg5));
}, arguments); },
__wbindgen_generic_0000000000000001: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000002: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_4493);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000003: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1053);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000004: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052_13);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000005: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052_14);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000006: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052_15);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000007: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_2394);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000008: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_2395);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000009: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052_18);
return addHeapObject(ret);
},
__wbindgen_generic_000000000000000a: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052_19);
return addHeapObject(ret);
},
__wbindgen_generic_000000000000000b: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052_20);
return addHeapObject(ret);
},
__wbindgen_generic_000000000000000c: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1052_21);
return addHeapObject(ret);
},
__wbindgen_generic_000000000000000d: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_2394_22);
return addHeapObject(ret);
},
__wbindgen_generic_000000000000000e: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_2394_23);
return addHeapObject(ret);
},
__wbindgen_generic_000000000000000f: function(arg0, arg1) {
const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_1051);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000010: function(arg0) {
const ret = arg0;
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000011: function(arg0, arg1) {
const ret = getArrayU8FromWasm0(arg0, arg1);
return addHeapObject(ret);
},
__wbindgen_generic_0000000000000012: function(arg0, arg1) {
const ret = getStringFromWasm0(arg0, arg1);
return addHeapObject(ret);
},
__wbindgen_object_clone_ref: function(arg0) {
const ret = getObject(arg0);
return addHeapObject(ret);
},
__wbindgen_object_drop_ref: function(arg0) {
takeObject(arg0);
},
};
return {
__proto__: null,
"./ramen_bg.js": import0,
};
}
function __wasm_bindgen_func_elem_1051(arg0, arg1) {
wasm.__wasm_bindgen_func_elem_1051(arg0, arg1);
}
function __wasm_bindgen_func_elem_1052(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_1052_13(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052_13(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_1052_14(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052_14(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_1052_15(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052_15(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_2395(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_2395(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_1052_18(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052_18(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_1052_19(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052_19(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_1052_20(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052_20(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_1052_21(arg0, arg1, arg2) {
wasm.__wasm_bindgen_func_elem_1052_21(arg0, arg1, addHeapObject(arg2));
}
function __wasm_bindgen_func_elem_4493(arg0, arg1, arg2) {
try {
const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
wasm.__wasm_bindgen_func_elem_4493(retptr, arg0, arg1, addHeapObject(arg2));
var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
if (r1) {
throw takeObject(r0);
}
} finally {
wasm.__wbindgen_add_to_stack_pointer(16);
}
}
function __wasm_bindgen_func_elem_1053(arg0, arg1, arg2, arg3) {
wasm.__wasm_bindgen_func_elem_1053(arg0, arg1, addHeapObject(arg2), addHeapObject(arg3));
}
function __wasm_bindgen_func_elem_2394(arg0, arg1, arg2) {
try {
const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
wasm.__wasm_bindgen_func_elem_2394(retptr, arg0, arg1, addHeapObject(arg2));
var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
if (r1) {
throw takeObject(r0);
}
} finally {
wasm.__wbindgen_add_to_stack_pointer(16);
}
}
function __wasm_bindgen_func_elem_2394_22(arg0, arg1, arg2) {
try {
const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
wasm.__wasm_bindgen_func_elem_2394_22(retptr, arg0, arg1, addHeapObject(arg2));
var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
if (r1) {
throw takeObject(r0);
}
} finally {
wasm.__wbindgen_add_to_stack_pointer(16);
}
}
function __wasm_bindgen_func_elem_2394_23(arg0, arg1, arg2) {
try {
const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
wasm.__wasm_bindgen_func_elem_2394_23(retptr, arg0, arg1, addHeapObject(arg2));
var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
if (r1) {
throw takeObject(r0);
}
} finally {
wasm.__wbindgen_add_to_stack_pointer(16);
}
}
const __wbindgen_enum_GpuAddressMode = ["clamp-to-edge", "repeat", "mirror-repeat"];
const __wbindgen_enum_GpuAutoLayoutMode = ["auto"];
const __wbindgen_enum_GpuBlendFactor = ["zero", "one", "src", "one-minus-src", "src-alpha", "one-minus-src-alpha", "dst", "one-minus-dst", "dst-alpha", "one-minus-dst-alpha", "src-alpha-saturated", "constant", "one-minus-constant", "src1", "one-minus-src1", "src1-alpha", "one-minus-src1-alpha"];
const __wbindgen_enum_GpuBlendOperation = ["add", "subtract", "reverse-subtract", "min", "max"];
const __wbindgen_enum_GpuBufferBindingType = ["uniform", "storage", "read-only-storage"];
const __wbindgen_enum_GpuCanvasAlphaMode = ["opaque", "premultiplied"];
const __wbindgen_enum_GpuCanvasToneMappingMode = ["standard", "extended"];
const __wbindgen_enum_GpuCompareFunction = ["never", "less", "equal", "less-equal", "greater", "not-equal", "greater-equal", "always"];
const __wbindgen_enum_GpuCullMode = ["none", "front", "back"];
const __wbindgen_enum_GpuErrorFilter = ["validation", "out-of-memory", "internal"];
const __wbindgen_enum_GpuFilterMode = ["nearest", "linear"];
const __wbindgen_enum_GpuFrontFace = ["ccw", "cw"];
const __wbindgen_enum_GpuIndexFormat = ["uint16", "uint32"];
const __wbindgen_enum_GpuLoadOp = ["load", "clear"];
const __wbindgen_enum_GpuMipmapFilterMode = ["nearest", "linear"];
const __wbindgen_enum_GpuPowerPreference = ["low-power", "high-performance"];
const __wbindgen_enum_GpuPrimitiveTopology = ["point-list", "line-list", "line-strip", "triangle-list", "triangle-strip"];
const __wbindgen_enum_GpuSamplerBindingType = ["filtering", "non-filtering", "comparison"];
const __wbindgen_enum_GpuStencilOperation = ["keep", "zero", "replace", "invert", "increment-clamp", "decrement-clamp", "increment-wrap", "decrement-wrap"];
const __wbindgen_enum_GpuStorageTextureAccess = ["write-only", "read-only", "read-write"];
const __wbindgen_enum_GpuStoreOp = ["store", "discard"];
const __wbindgen_enum_GpuTextureAspect = ["all", "stencil-only", "depth-only"];
const __wbindgen_enum_GpuTextureDimension = ["1d", "2d", "3d"];
const __wbindgen_enum_GpuTextureFormat = ["r8unorm", "r8snorm", "r8uint", "r8sint", "r16unorm", "r16snorm", "r16uint", "r16sint", "r16float", "rg8unorm", "rg8snorm", "rg8uint", "rg8sint", "r32uint", "r32sint", "r32float", "rg16unorm", "rg16snorm", "rg16uint", "rg16sint", "rg16float", "rgba8unorm", "rgba8unorm-srgb", "rgba8snorm", "rgba8uint", "rgba8sint", "bgra8unorm", "bgra8unorm-srgb", "rgb9e5ufloat", "rgb10a2uint", "rgb10a2unorm", "rg11b10ufloat", "rg32uint", "rg32sint", "rg32float", "rgba16unorm", "rgba16snorm", "rgba16uint", "rgba16sint", "rgba16float", "rgba32uint", "rgba32sint", "rgba32float", "stencil8", "depth16unorm", "depth24plus", "depth24plus-stencil8", "depth32float", "depth32float-stencil8", "bc1-rgba-unorm", "bc1-rgba-unorm-srgb", "bc2-rgba-unorm", "bc2-rgba-unorm-srgb", "bc3-rgba-unorm", "bc3-rgba-unorm-srgb", "bc4-r-unorm", "bc4-r-snorm", "bc5-rg-unorm", "bc5-rg-snorm", "bc6h-rgb-ufloat", "bc6h-rgb-float", "bc7-rgba-unorm", "bc7-rgba-unorm-srgb", "etc2-rgb8unorm", "etc2-rgb8unorm-srgb", "etc2-rgb8a1unorm", "etc2-rgb8a1unorm-srgb", "etc2-rgba8unorm", "etc2-rgba8unorm-srgb", "eac-r11unorm", "eac-r11snorm", "eac-rg11unorm", "eac-rg11snorm", "astc-4x4-unorm", "astc-4x4-unorm-srgb", "astc-5x4-unorm", "astc-5x4-unorm-srgb", "astc-5x5-unorm", "astc-5x5-unorm-srgb", "astc-6x5-unorm", "astc-6x5-unorm-srgb", "astc-6x6-unorm", "astc-6x6-unorm-srgb", "astc-8x5-unorm", "astc-8x5-unorm-srgb", "astc-8x6-unorm", "astc-8x6-unorm-srgb", "astc-8x8-unorm", "astc-8x8-unorm-srgb", "astc-10x5-unorm", "astc-10x5-unorm-srgb", "astc-10x6-unorm", "astc-10x6-unorm-srgb", "astc-10x8-unorm", "astc-10x8-unorm-srgb", "astc-10x10-unorm", "astc-10x10-unorm-srgb", "astc-12x10-unorm", "astc-12x10-unorm-srgb", "astc-12x12-unorm", "astc-12x12-unorm-srgb"];
const __wbindgen_enum_GpuTextureSampleType = ["float", "unfilterable-float", "depth", "sint", "uint"];
const __wbindgen_enum_GpuTextureViewDimension = ["1d", "2d", "2d-array", "cube", "cube-array", "3d"];
const __wbindgen_enum_GpuVertexFormat = ["uint8", "uint8x2", "uint8x4", "sint8", "sint8x2", "sint8x4", "unorm8", "unorm8x2", "unorm8x4", "snorm8", "snorm8x2", "snorm8x4", "uint16", "uint16x2", "uint16x4", "sint16", "sint16x2", "sint16x4", "unorm16", "unorm16x2", "unorm16x4", "snorm16", "snorm16x2", "snorm16x4", "float16", "float16x2", "float16x4", "float32", "float32x2", "float32x3", "float32x4", "uint32", "uint32x2", "uint32x3", "uint32x4", "sint32", "sint32x2", "sint32x3", "sint32x4", "unorm10-10-10-2", "unorm8x4-bgra"];
const __wbindgen_enum_GpuVertexStepMode = ["vertex", "instance"];
const __wbindgen_enum_ResizeObserverBoxOptions = ["border-box", "content-box", "device-pixel-content-box"];
const __wbindgen_enum_VisibilityState = ["hidden", "visible"];
const BandFinalization = (typeof FinalizationRegistry === 'undefined')
? { register: () => {}, unregister: () => {} }
: new FinalizationRegistry(ptr => wasm.__wbg_band_free(ptr, 1));
function addHeapObject(obj) {
if (heap_next === heap.length) heap.push(heap.length + 1);
const idx = heap_next;
heap_next = heap[idx];
heap[idx] = obj;
return idx;
}
const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
? { register: () => {}, unregister: () => {} }
: new FinalizationRegistry(state => wasm.__wbindgen_export5(state.a, state.b));
function debugString(val) {
const type = typeof val;
if (type == 'number' || type == 'boolean' || val == null) {
return  `${val}`;
}
if (type == 'string') {
return `"${val}"`;
}
if (type == 'symbol') {
const description = val.description;
if (description == null) {
return 'Symbol';
} else {
return `Symbol(${description})`;
}
}
if (type == 'function') {
const name = val.name;
if (typeof name == 'string' && name.length > 0) {
return `Function(${name})`;
} else {
return 'Function';
}
}
if (Array.isArray(val)) {
const length = val.length;
let debug = '[';
if (length > 0) {
debug += debugString(val[0]);
}
for(let i = 1; i < length; i++) {
debug += ', ' + debugString(val[i]);
}
debug += ']';
return debug;
}
const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
let className;
if (builtInMatches && builtInMatches.length > 1) {
className = builtInMatches[1];
} else {
return toString.call(val);
}
if (className == 'Object') {
try {
return 'Object(' + JSON.stringify(val) + ')';
} catch (_) {
return 'Object';
}
}
if (val instanceof Error) {
return `${val.name}: ${val.message}\n${val.stack}`;
}
return className;
}
function dropObject(idx) {
if (idx < 1028) return;
heap[idx] = heap_next;
heap_next = idx;
}
function getArrayF32FromWasm0(ptr, len) {
ptr = ptr >>> 0;
return getFloat32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}
function getArrayJsValueViewFromWasm0(ptr, len) {
ptr = ptr >>> 0;
const mem = getDataViewMemory0();
const result = [];
for (let i = ptr; i < ptr + 4 * len; i += 4) {
result.push(getObject(mem.getUint32(i, true)));
}
return result;
}
function getArrayU32FromWasm0(ptr, len) {
ptr = ptr >>> 0;
return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}
function getArrayU8FromWasm0(ptr, len) {
ptr = ptr >>> 0;
return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
}
return cachedDataViewMemory0;
}
let cachedFloat32ArrayMemory0 = null;
function getFloat32ArrayMemory0() {
if (cachedFloat32ArrayMemory0 === null || cachedFloat32ArrayMemory0.byteLength === 0) {
cachedFloat32ArrayMemory0 = new Float32Array(wasm.memory.buffer);
}
return cachedFloat32ArrayMemory0;
}
function getStringFromWasm0(ptr, len) {
return decodeText(ptr >>> 0, len);
}
let cachedUint32ArrayMemory0 = null;
function getUint32ArrayMemory0() {
if (cachedUint32ArrayMemory0 === null || cachedUint32ArrayMemory0.byteLength === 0) {
cachedUint32ArrayMemory0 = new Uint32Array(wasm.memory.buffer);
}
return cachedUint32ArrayMemory0;
}
let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
}
return cachedUint8ArrayMemory0;
}
function getObject(idx) { return heap[idx]; }
function handleError(f, args) {
try {
return f.apply(this, args);
} catch (e) {
wasm.__wbindgen_export3(addHeapObject(e));
}
}
let heap = new Array(1024).fill(undefined);
heap.push(undefined, null, true, false);
let heap_next = heap.length;
function isLikeNone(x) {
return x === undefined || x === null;
}
function makeMutClosure(arg0, arg1, f) {
const state = { a: arg0, b: arg1, cnt: 1 };
const real = (...args) => {
state.cnt++;
const a = state.a;
state.a = 0;
try {
return f(a, state.b, ...args);
} finally {
state.a = a;
real._wbg_cb_unref();
}
};
real._wbg_cb_unref = () => {
if (--state.cnt === 0) {
wasm.__wbindgen_export5(state.a, state.b);
state.a = 0;
CLOSURE_DTORS.unregister(state);
}
};
CLOSURE_DTORS.register(real, state, state);
return real;
}
function passArray8ToWasm0(arg, malloc) {
const ptr = malloc(arg.length * 1, 1) >>> 0;
getUint8ArrayMemory0().set(arg, ptr / 1);
WASM_VECTOR_LEN = arg.length;
return ptr;
}
function passArrayF32ToWasm0(arg, malloc) {
const ptr = malloc(arg.length * 4, 4) >>> 0;
getFloat32ArrayMemory0().set(arg, ptr / 4);
WASM_VECTOR_LEN = arg.length;
return ptr;
}
function passStringToWasm0(arg, malloc, realloc) {
if (realloc === undefined) {
const buf = cachedTextEncoder.encode(arg);
const ptr = malloc(buf.length, 1) >>> 0;
getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
WASM_VECTOR_LEN = buf.length;
return ptr;
}
let len = arg.length;
let ptr = malloc(len, 1) >>> 0;
const mem = getUint8ArrayMemory0();
let offset = 0;
for (; offset < len; offset++) {
const code = arg.charCodeAt(offset);
if (code > 0x7F) break;
mem[ptr + offset] = code;
}
if (offset !== len) {
if (offset !== 0) {
arg = arg.slice(offset);
}
ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
const ret = cachedTextEncoder.encodeInto(arg, view);
offset += ret.written;
ptr = realloc(ptr, len, offset, 1) >>> 0;
}
WASM_VECTOR_LEN = offset;
return ptr;
}
function takeObject(idx) {
const ret = getObject(idx);
dropObject(idx);
return ret;
}
let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
numBytesDecoded += len;
if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
numBytesDecoded = len;
}
return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
const cachedTextEncoder = new TextEncoder();
if (!('encodeInto' in cachedTextEncoder)) {
cachedTextEncoder.encodeInto = function (arg, view) {
const buf = cachedTextEncoder.encode(arg);
view.set(buf);
return {
read: arg.length,
written: buf.length
};
};
}
let WASM_VECTOR_LEN = 0;
let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
wasmInstance = instance;
wasm = instance.exports;
wasmModule = module;
cachedDataViewMemory0 = null;
cachedFloat32ArrayMemory0 = null;
cachedUint32ArrayMemory0 = null;
cachedUint8ArrayMemory0 = null;
wasm.__wbindgen_start();
return wasm;
}
async function __wbg_load(module, imports) {
if (typeof Response === 'function' && module instanceof Response) {
if (!module.ok) {
throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
}
if (typeof WebAssembly.instantiateStreaming === 'function') {
try {
return await WebAssembly.instantiateStreaming(module, imports);
} catch (e) {
const validResponse = expectedResponseType(module.type);
if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
} else { throw e; }
}
}
const bytes = await module.arrayBuffer();
return await WebAssembly.instantiate(bytes, imports);
} else {
const instance = await WebAssembly.instantiate(module, imports);
if (instance instanceof WebAssembly.Instance) {
return { instance, module };
} else {
return instance;
}
}
function expectedResponseType(type) {
switch (type) {
case 'basic': case 'cors': case 'default': return true;
}
return false;
}
}
function initSync(module) {
if (wasm !== undefined) return wasm;
if (module !== undefined) {
if (Object.getPrototypeOf(module) === Object.prototype) {
({module} = module)
} else {
console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
}
}
const imports = __wbg_get_imports();
if (!(module instanceof WebAssembly.Module)) {
module = new WebAssembly.Module(module);
}
const instance = new WebAssembly.Instance(module, imports);
return __wbg_finalize_init(instance, module);
}
async function __wbg_init(module_or_path) {
if (wasm !== undefined) return wasm;
if (module_or_path !== undefined) {
if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
({module_or_path} = module_or_path)
} else {
console.warn('using deprecated parameters for the initialization function; pass a single object instead')
}
}
if (module_or_path === undefined) {
module_or_path = new URL('ramen_bg.wasm', import.meta.url);
}
const imports = __wbg_get_imports();
if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
module_or_path = fetch(module_or_path);
}
const { instance, module } = await __wbg_load(await module_or_path, imports);
return __wbg_finalize_init(instance, module);
}
export { initSync, __wbg_init as default };
