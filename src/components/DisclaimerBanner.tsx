import { ko } from '@/content/ko';

export function DisclaimerBanner() {
  return <details className="spec-note">
    <summary>{ko.disclaimer.title}</summary>
    <p>{ko.disclaimer.body}</p>
  </details>;
}
