interface BatchModeProps {
  batch: boolean;
  onChange: (batch: boolean) => void;
}

export const BatchMode = ({ batch, onChange }: BatchModeProps) => {
  return (
    <fieldset className="fieldset">
      <label className="label flex items-center gap-2 justify-end">
        <span>{batch ? "Batch mode" : "Individual mode"}</span>
        <input
          type="checkbox"
          checked={batch}
          className="toggle bg-secondary gradient-border"
          onChange={e => onChange(e.target.checked)}
        />
      </label>
    </fieldset>
  );
};
