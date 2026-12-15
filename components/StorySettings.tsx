import {
  GENERATION_TONES,
  toneLabels,
  type GenerationOptions,
} from '@/commerce/src/config/generation-options';

export function Tones({ platonic = false }: { platonic?: boolean }) {
  return (
    <>
      {GENERATION_TONES.map((t) => (
        <option key={t} value={t} disabled={platonic && t === 'romantic'}>
          {toneLabels[t]}
        </option>
      ))}
    </>
  );
}
const control =
  'block mt-2 min-h-11 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm font-normal dark:bg-slate-900 dark:border-slate-600';
export function StorySettings({
  value,
  change,
}: {
  value: Pick<GenerationOptions, 'canon' | 'context'>;
  change: (v: Pick<GenerationOptions, 'canon' | 'context'>) => void;
}) {
  return (
    <div className="col-span-full space-y-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
      <label className="block text-sm font-medium">
        Story setting · AI only
        <select
          className={control}
          value={value.canon ?? 'open'}
          onChange={(e) => change({ ...value, canon: e.target.value as GenerationOptions['canon'] })}
        >
          <option value="open">Open interpretation</option>
          <option value="canon">Canon compliant</option>
          <option value="au">Alternate universe (AU)</option>
        </select>
      </label>
      <label className="block text-sm font-medium">
        Character context / canon rules · AI only
        <textarea
          className={control}
          rows={3}
          maxLength={600}
          value={value.context ?? ''}
          placeholder="Keep them friends. Stay within season one. No later spoilers."
          onChange={(e) => change({ ...value, context: e.target.value })}
        />
      </label>
      <p className="text-xs text-slate-500 dark:text-slate-300">
        Check lore before sharing. Free templates don’t apply custom rules. {(value.context || '').length}/600
      </p>
    </div>
  );
}
