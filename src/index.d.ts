export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface SetInvisibleWatermarkInput {
	/** 삽입할 워터마크 코드 (1 ~ 21,767,823,359 사이의 숫자) */
	code: number;
	/** image_url */
	image_url?: string;
}
/** 비가시성 워터마크 삽입 */
export function setInvisibleWatermark(input: SetInvisibleWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetInvisibleWatermarkInput {
	/** image_url */
	image_url?: string;
}
/** 비가시성 워터마크 조회 */
export function getInvisibleWatermark(input: GetInvisibleWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;

export interface DrawPdfWatermarkInput {
	/** 워터마크 문자열 (최대 30자) */
	wm: string;
	/** 워터마크 글자 크기 (8 ~ 30, 기본값 10) */
	font_size?: number;
	/** 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) */
	color?: string;
	/** 워터마크 투명도 (0 ~ 1, 기본값 0.05) */
	opacity?: number;
	/** 워터마크 각도 (0 ~ 360, 기본값 35) */
	angle?: number;
	/** 워터마크 글자 밀집도 (100 ~ 200, 기본값 150) */
	density?: number;
	/** 워터마크 적용 너비 (0 ~ 2000, 기본값 550, A4 기준) */
	width?: number;
	/** 워터마크 적용 높이 (0 ~ 2000, 기본값 800, A4 기준) */
	height?: number;
	/** pdf_url */
	pdf_url?: string;
}
/** PDF 워터마크 삽입 */
export function drawPdfWatermark(input: DrawPdfWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;

export interface DrawImageWatermarkInput {
	/** 워터마크 문자열 (최대 30자) */
	wm: string;
	/** 워터마크 글자 크기 (10 ~ 100, 기본값 10) */
	font_size?: number;
	/** 워터마크 색상 HEX (000000 ~ FFFFFF, 기본값 EEEEEE) */
	color?: string;
	/** 워터마크 투명도 (0 ~ 1, 기본값 0.5) */
	opacity?: number;
	/** 워터마크 글자 밀집도 (5 ~ 15, 기본값 10) */
	density?: number;
	/** image_url */
	image_url?: string;
}
/** 이미지 워터마크 삽입 */
export function drawImageWatermark(input: DrawImageWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	setInvisibleWatermark(input: SetInvisibleWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;
	getInvisibleWatermark(input: GetInvisibleWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;
	drawPdfWatermark(input: DrawPdfWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;
	drawImageWatermark(input: DrawImageWatermarkInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof setInvisibleWatermark;
export default main;
