import { Progress } from 'handy-ds';

export default function StateLoadingExample() {
  return (
    <Progress.Root value={null}>
      <Progress.Label>Loading reports</Progress.Label>
      <Progress.Track><Progress.Indicator /></Progress.Track>
    </Progress.Root>
  );
}
