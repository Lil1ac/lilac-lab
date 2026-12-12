"use client";

import { useState } from "react";

// 重放工单里的五项循环下标例子。只在浏览器内计算，不调用模型或执行外部代码。
export function PatchExample() {
  const [index, setIndex] = useState(12);
  const actual = index === 5 ? 0 : index;
  const expected = index % 5;
  const matches = actual === expected;

  return (
    <figure className="patch-example">
      <figcaption>循环下标测试</figcaption>
      <div className="example-controls">
        <label htmlFor="sample-index">输入 <output>{index}</output></label>
        <input id="sample-index" type="range" min={0} max={20} value={index}
          onChange={(event) => setIndex(event.currentTarget.valueAsNumber)} />
        <div role="group" aria-label="原题用例">
          {[1, 5, 12].map((value) => (
            <button type="button" key={value} aria-pressed={index === value}
              onClick={() => setIndex(value)}>{value}</button>
          ))}
        </div>
      </div>
      <div className="predictions">
        <div>候选补丁 <code>0 if i == 5 else i</code> <strong>{actual}</strong></div>
        <div>参考实现 <code>i % 5</code> <strong>{expected}</strong></div>
      </div>
      <p role="status">
        {matches
          ? `用例通过。输入 ${index} 时，两种实现均返回 ${expected}。`
          : `用例未通过。输入 ${index} 时，预期返回 ${expected}，候选补丁返回 ${actual}，超出有效下标范围 0 至 4。`}
      </p>
    </figure>
  );
}
