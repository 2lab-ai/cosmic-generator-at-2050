export function PriorArt() {
  return (
    <aside id="prior-art" className="prose-col">
      <details className="tech-box">
        <summary>프로토타입은 어디까지 작동했나?</summary>
        <div className="tech-body">
          <p><a href="https://github.com/2lab-ai/2hal9#readme">2hal9의 측정표</a>에서 25개 노드는 생성·탐색·군집화까지 2.01 μs가 걸렸다. 1만 개 행에는 생성 시간 85.83 μs만 기록돼 있다. 같은 범위를 다시 측정해야 두 속도를 비교할 수 있다.</p>
          <p><a href="https://github.com/labforadvancedstudy/hal-sleep-wake#readme">수면·각성 실험</a>에서는 ResNet-18과 LoRA를 써서 CIFAR-10에서 CIFAR-100으로 학습을 이어 간다. 공개 저장소에는 실험을 실행하는 코드가 있고, 이 구현에서 망각률을 얼마나 줄였는지는 측정이 남아 있다.</p>
        </div>
      </details>
    </aside>
  );
}
