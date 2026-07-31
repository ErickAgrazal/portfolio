import { mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const echartsPath = resolve(root, 'node_modules/echarts/dist/echarts.min.js');
const outputPath = resolve(
  root,
  'src/assets/images/projects/cobb-log-analyzer/analyze.png',
);

const echartsSource = await readFile(echartsPath, 'utf8');
await mkdir(dirname(outputPath), { recursive: true });

const browser = await chromium.launch();

try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 760 },
    deviceScaleFactor: 1,
  });

  await page.setContent(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <style>
          * { box-sizing: border-box; }
          html, body { width: 1280px; height: 760px; margin: 0; }
          body {
            color: #183a35;
            background: #dcece5;
            font-family: Arial, Helvetica, sans-serif;
          }
          [data-cobb-capture] {
            display: grid;
            grid-template-rows: auto auto minmax(0, 1fr);
            width: 1280px;
            height: 760px;
            padding: 42px 46px 40px;
            background: #dcece5;
          }
          .capture-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 32px;
            padding-bottom: 24px;
            border-bottom: 1px solid rgba(24, 58, 53, 0.26);
          }
          .capture-kicker,
          .capture-badge,
          .capture-file,
          .metric-label {
            font-family: "Courier New", Courier, monospace;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }
          .capture-kicker { margin: 0 0 8px; color: #36615a; }
          h1 {
            margin: 0;
            font-size: 33px;
            line-height: 1.05;
            letter-spacing: -0.035em;
          }
          .capture-meta {
            display: flex;
            align-items: center;
            gap: 16px;
          }
          .capture-file { color: #183a35; text-transform: none; }
          .capture-badge {
            padding: 9px 12px;
            color: #183a35;
            border: 1px solid rgba(24, 58, 53, 0.42);
            background: rgba(249, 245, 231, 0.72);
          }
          .metrics {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 18px;
            padding: 20px 0 18px;
          }
          .metric {
            display: flex;
            min-height: 68px;
            align-items: center;
            justify-content: space-between;
            gap: 24px;
            padding: 13px 18px;
            color: #f8f4e8;
            background: #183a35;
          }
          .metric-label { color: #b8d7c8; }
          .metric-value {
            font-size: 24px;
            font-weight: 750;
            letter-spacing: -0.03em;
          }
          .estimate {
            margin-left: 8px;
            color: #f0a054;
            font-family: "Courier New", Courier, monospace;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.08em;
            text-transform: uppercase;
          }
          .charts {
            display: grid;
            grid-template-columns: 1.08fr 0.92fr;
            min-height: 0;
            overflow: hidden;
            border: 1px solid rgba(24, 58, 53, 0.24);
            background: rgba(249, 245, 231, 0.66);
          }
          .chart-panel {
            display: grid;
            grid-template-rows: auto minmax(0, 1fr);
            min-width: 0;
            min-height: 0;
            padding: 20px 20px 12px;
          }
          .chart-panel + .chart-panel {
            border-left: 1px solid rgba(24, 58, 53, 0.24);
          }
          .chart-panel h2 {
            margin: 0;
            font-size: 16px;
            line-height: 1.2;
          }
          [data-chart] { min-width: 0; min-height: 0; }
        </style>
      </head>
      <body>
        <main data-cobb-capture>
          <header class="capture-header">
            <div>
              <p class="capture-kicker">Cobb Log Analyzer</p>
              <h1>Analyze pull evidence</h1>
            </div>
            <div class="capture-meta">
              <span class="capture-file">sample_pull.csv</span>
              <span class="capture-badge">Representative sample</span>
            </div>
          </header>
          <section class="metrics" aria-label="Estimated pull metrics">
            <div class="metric">
              <span class="metric-label">Estimated airflow power</span>
              <span class="metric-value">268 whp <span class="estimate">estimate</span></span>
            </div>
            <div class="metric">
              <span class="metric-label">Peak boost</span>
              <span class="metric-value">20.4 psi</span>
            </div>
          </section>
          <section class="charts">
            <div class="chart-panel">
              <h2>Correlated channels</h2>
              <div data-chart="channels"></div>
            </div>
            <div class="chart-panel">
              <h2>Virtual dyno <span class="estimate">estimate</span></h2>
              <div data-chart="dyno"></div>
            </div>
          </section>
        </main>
      </body>
    </html>
  `);

  await page.addScriptTag({ content: echartsSource });
  await page.evaluate(() => {
    const rpm = [3000, 3100, 3300, 3600, 4000, 4400, 4800, 5200, 5600, 6000, 6200];
    const boost = [2.1, 5.2, 12.5, 17.8, 19.5, 20.1, 20.4, 20.3, 20.1, 19.8, 8];
    const maf = [80, 120, 180, 240, 290, 320, 335, 330, 320, 300, 150];
    const dynoRpm = [3000, 3600, 4000, 4400, 4800, 5200, 5600, 6000];
    const hp = [86, 142, 191, 228, 254, 268, 261, 244];
    const torque = [151, 207, 251, 272, 278, 271, 245, 214];
    const ink = '#183a35';
    const muted = '#52736d';
    const line = 'rgba(24, 58, 53, 0.14)';
    const labelStyle = {
      color: muted,
      fontFamily: '"Courier New", monospace',
      fontSize: 11,
    };
    const shared = {
      animation: false,
      textStyle: { fontFamily: 'Arial, Helvetica, sans-serif' },
      grid: { top: 50, right: 54, bottom: 42, left: 52, containLabel: true },
      tooltip: { show: false },
      legend: {
        top: 4,
        right: 4,
        itemWidth: 18,
        itemHeight: 3,
        textStyle: labelStyle,
      },
      xAxis: {
        type: 'category',
        name: 'RPM',
        nameLocation: 'middle',
        nameGap: 29,
        nameTextStyle: labelStyle,
        data: rpm,
        axisLine: { lineStyle: { color: muted } },
        axisTick: { show: false },
        axisLabel: { ...labelStyle, interval: 1 },
      },
    };

    const channels = window.echarts.init(
      document.querySelector('[data-chart="channels"]'),
      null,
      { renderer: 'canvas' },
    );
    channels.setOption({
      ...shared,
      yAxis: [
        {
          type: 'value',
          name: 'Boost (psi)',
          min: 0,
          max: 24,
          nameTextStyle: labelStyle,
          axisLabel: labelStyle,
          splitLine: { lineStyle: { color: line } },
        },
        {
          type: 'value',
          name: 'MAF (g/s)',
          min: 0,
          max: 360,
          nameTextStyle: labelStyle,
          axisLabel: labelStyle,
          splitLine: { show: false },
        },
      ],
      series: [
        {
          name: 'Boost',
          type: 'line',
          data: boost,
          symbol: 'circle',
          symbolSize: 5,
          lineStyle: { width: 3, color: '#d86b36' },
          itemStyle: { color: '#d86b36' },
        },
        {
          name: 'MAF',
          type: 'line',
          yAxisIndex: 1,
          data: maf,
          symbol: 'none',
          lineStyle: { width: 3, color: ink },
        },
      ],
    });

    const dyno = window.echarts.init(
      document.querySelector('[data-chart="dyno"]'),
      null,
      { renderer: 'canvas' },
    );
    dyno.setOption({
      ...shared,
      xAxis: { ...shared.xAxis, data: dynoRpm, axisLabel: { ...labelStyle, interval: 0 } },
      yAxis: {
        type: 'value',
        min: 0,
        max: 320,
        name: 'Estimated output',
        nameTextStyle: labelStyle,
        axisLabel: labelStyle,
        splitLine: { lineStyle: { color: line } },
      },
      series: [
        {
          name: 'HP',
          type: 'line',
          data: hp,
          symbol: 'circle',
          symbolSize: 5,
          lineStyle: { width: 3, color: '#d86b36' },
          itemStyle: { color: '#d86b36' },
        },
        {
          name: 'Torque',
          type: 'line',
          data: torque,
          symbol: 'none',
          lineStyle: { width: 3, color: ink },
        },
      ],
    });
  });

  await page.waitForFunction(
    () => document.querySelectorAll('[data-chart] canvas').length === 2,
  );
  await page.locator('[data-cobb-capture]').screenshot({ path: outputPath });
} finally {
  await browser.close();
}
