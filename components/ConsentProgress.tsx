type Props = {
  current?: number;
  target?: number;
};

export function ConsentProgress({ current = 30, target = 50 }: Props) {
  const ratio = Math.min(100, (current / target) * 100);

  return (
    <div className="card">
      <h2 className="section-title">현재 목표 동의율</h2>
      <p className="section-subtitle">
        최소 <span className="font-bold">30%</span> 동의 확보,{" "}
        <span className="font-bold">50%</span> 참여 도전을 목표로 합니다.
      </p>
      <div className="mb-3 flex items-center justify-between text-body-lg">
        <span className="font-semibold text-slate-800">
          현재 목표: {current}%
        </span>
        <span className="text-slate-600">목표: {target}%</span>
      </div>
      <div className="h-4 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-success"
          style={{ width: `${ratio}%` }}
        />
      </div>
    </div>
  );
}

