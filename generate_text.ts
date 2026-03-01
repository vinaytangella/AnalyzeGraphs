import {generateText, modelMessageSchema} from "ai";
import {google} from "@ai-sdk/google";

const modelId = "gemini-2.5-flash";

const timeSeriesData = [
    { time: '2026-03-01T00:00:00Z', series1: 10, series2: 50, series3: 150 },
    { time: '2026-03-01T00:01:00Z', series1: 12, series2: 52, series3: 155 },
    { time: '2026-03-01T00:02:00Z', series1: 15, series2: 55, series3: 160 },
    { time: '2026-03-01T00:03:00Z', series1: 18, series2: 58, series3: 165 },
    { time: '2026-03-01T00:04:00Z', series1: 22, series2: 61, series3: 170 },
    { time: '2026-03-01T00:05:00Z', series1: 25, series2: 64, series3: 175 },
    { time: '2026-03-01T00:06:00Z', series1: 28, series2: 67, series3: 180 },
    { time: '2026-03-01T00:07:00Z', series1: 30, series2: 70, series3: 185 },
    { time: '2026-03-01T00:08:00Z', series1: 33, series2: 73, series3: 190 },
    { time: '2026-03-01T00:09:00Z', series1: 35, series2: 76, series3: 195 },
    { time: '2026-03-01T00:10:00Z', series1: 38, series2: 79, series3: 200 },
    { time: '2026-03-01T00:11:00Z', series1: 40, series2: 82, series3: 205 },
    { time: '2026-03-01T00:12:00Z', series1: 42, series2: 85, series3: 210 },
    { time: '2026-03-01T00:13:00Z', series1: 45, series2: 88, series3: 215 },
    { time: '2026-03-01T00:14:00Z', series1: 48, series2: 91, series3: 220 },
    { time: '2026-03-01T00:15:00Z', series1: 50, series2: 94, series3: 225 },
    { time: '2026-03-01T00:16:00Z', series1: 52, series2: 97, series3: 230 },
    { time: '2026-03-01T00:17:00Z', series1: 55, series2: 100, series3: 235 },
    { time: '2026-03-01T00:18:00Z', series1: 58, series2: 103, series3: 240 },
    { time: '2026-03-01T00:19:00Z', series1: 60, series2: 106, series3: 245 },
    { time: '2026-03-01T00:20:00Z', series1: 62, series2: 109, series3: 250 },
    { time: '2026-03-01T00:21:00Z', series1: 65, series2: 112, series3: 255 },
    { time: '2026-03-01T00:22:00Z', series1: 68, series2: 115, series3: 260 },
    { time: '2026-03-01T00:23:00Z', series1: 70, series2: 118, series3: 265 },
    { time: '2026-03-01T00:24:00Z', series1: 72, series2: 121, series3: 270 },
    { time: '2026-03-01T00:25:00Z', series1: 75, series2: 124, series3: 275 },
    { time: '2026-03-01T00:26:00Z', series1: 78, series2: 127, series3: 280 },
    { time: '2026-03-01T00:27:00Z', series1: 80, series2: 130, series3: 285 },
    { time: '2026-03-01T00:28:00Z', series1: 82, series2: 133, series3: 290 },
    { time: '2026-03-01T00:29:00Z', series1: 85, series2: 136, series3: 295 },
    { time: '2026-03-01T00:30:00Z', series1: 88, series2: 139, series3: 300 },
    { time: '2026-03-01T00:31:00Z', series1: 90, series2: 142, series3: 305 },
    { time: '2026-03-01T00:32:00Z', series1: 92, series2: 145, series3: 310 },
    { time: '2026-03-01T00:33:00Z', series1: 95, series2: 148, series3: 315 },
    { time: '2026-03-01T00:34:00Z', series1: 98, series2: 151, series3: 320 },
    { time: '2026-03-01T00:35:00Z', series1: 100, series2: 154, series3: 325 },
    { time: '2026-03-01T00:36:00Z', series1: 102, series2: 157, series3: 330 },
    { time: '2026-03-01T00:37:00Z', series1: 105, series2: 160, series3: 335 },
    { time: '2026-03-01T00:38:00Z', series1: 108, series2: 163, series3: 340 },
    { time: '2026-03-01T00:39:00Z', series1: 110, series2: 166, series3: 345 },
    { time: '2026-03-01T00:40:00Z', series1: 112, series2: 169, series3: 350 },
    { time: '2026-03-01T00:41:00Z', series1: 115, series2: 172, series3: 355 },
    { time: '2026-03-01T00:42:00Z', series1: 118, series2: 175, series3: 360 },
    { time: '2026-03-01T00:43:00Z', series1: 120, series2: 178, series3: 365 },
    { time: '2026-03-01T00:44:00Z', series1: 122, series2: 181, series3: 370 },
    { time: '2026-03-01T00:45:00Z', series1: 125, series2: 184, series3: 375 },
    { time: '2026-03-01T00:46:00Z', series1: 128, series2: 187, series3: 380 },
    { time: '2026-03-01T00:47:00Z', series1: 130, series2: 190, series3: 385 },
    { time: '2026-03-01T00:48:00Z', series1: 132, series2: 193, series3: 390 },
    { time: '2026-03-01T00:49:00Z', series1: 135, series2: 196, series3: 395 },
    { time: '2026-03-01T00:50:00Z', series1: 138, series2: 199, series3: 400 },
    { time: '2026-03-01T00:51:00Z', series1: 140, series2: 202, series3: 405 },
    { time: '2026-03-01T00:52:00Z', series1: 142, series2: 205, series3: 410 },
    { time: '2026-03-01T00:53:00Z', series1: 145, series2: 208, series3: 415 },
    { time: '2026-03-01T00:54:00Z', series1: 148, series2: 211, series3: 420 },
    { time: '2026-03-01T00:55:00Z', series1: 150, series2: 214, series3: 425 },
    { time: '2026-03-01T00:56:00Z', series1: 152, series2: 217, series3: 430 },
    { time: '2026-03-01T00:57:00Z', series1: 155, series2: 220, series3: 435 },
    { time: '2026-03-01T00:58:00Z', series1: 158, series2: 223, series3: 440 },
    { time: '2026-03-01T00:59:00Z', series1: 160, series2: 226, series3: 445 }
  ];
  

const result = await generateText({
    model: google(modelId),
    prompt: `you are a data analyst analze this time series: ${JSON.stringify(timeSeriesData)} Provide 1. Trend. Be Consise.`});

console.log(result);