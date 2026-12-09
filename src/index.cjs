'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	setInvisibleWatermark: { path: "/rest/set_watermark", method: "POST" },
	getInvisibleWatermark: { path: "/rest/get_watermark", method: "POST" },
	drawPdfWatermark: { path: "/rest/draw_watermark_pdf", method: "POST" },
	drawImageWatermark: { path: "/rest/draw_watermark_image", method: "POST" },
};

/** 비가시성 워터마크 삽입 */
function setInvisibleWatermark(input, options) {
	return request(OPS.setInvisibleWatermark, input, options);
}

/** 비가시성 워터마크 조회 */
function getInvisibleWatermark(input, options) {
	return request(OPS.getInvisibleWatermark, input, options);
}

/** PDF 워터마크 삽입 */
function drawPdfWatermark(input, options) {
	return request(OPS.drawPdfWatermark, input, options);
}

/** 이미지 워터마크 삽입 */
function drawImageWatermark(input, options) {
	return request(OPS.drawImageWatermark, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		setInvisibleWatermark: bind(setInvisibleWatermark),
		getInvisibleWatermark: bind(getInvisibleWatermark),
		drawPdfWatermark: bind(drawPdfWatermark),
		drawImageWatermark: bind(drawImageWatermark),
	};
}

module.exports = setInvisibleWatermark;
module.exports.default = setInvisibleWatermark;
Object.assign(module.exports, { setInvisibleWatermark, getInvisibleWatermark, drawPdfWatermark, drawImageWatermark, createClient, ApickError });
