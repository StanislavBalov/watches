import "./clockForm.css";
import type Clock from "../models/Clock";
import Tooltip from "./Tooltip";

interface ClockFormProps {
  form: Clock;
  onChange: (newForm: Clock) => void;
  onSubmit: (newForm: Clock) => void;
  tooltip: {
    zoneTooltip: string;
    offsetTooltip: string;
  };
}

const ClockForm = ({ form, tooltip, onChange, onSubmit }: ClockFormProps) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const newForm = { ...form, [name]: value };
    onChange(newForm);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    validateForm();
  };

  const validateForm = () => {
    const trimmedZone = form.zone.trim();
    if (!trimmedZone || !trimmedZone.match(/^[а-яa-z][а-яa-z -]*[а-яa-z]$/i)) {
      onSubmit({ ...form, zone: "" }); 
      return;
    }

    const trimmedOffset = form.offset.trim();
    const offset = Number(trimmedOffset);

    if (!trimmedOffset || isNaN(offset) || offset < -12 || offset > 14) {
      onSubmit({ ...form, offset: "" }); 
      return;
    }

    onSubmit({ zone: trimmedZone, offset: trimmedOffset });
  };

  return (
    <form className="clock-form" onSubmit={handleSubmit}>
      <div className="clock-form__column">
        <label htmlFor="zone" className="clock-form__zone-label">
          Название
        </label>
        <input
          id="zone"
          className="clock-form__zone-input"
          type="text"
          required
          placeholder="город"
          name="zone"
          value={form.zone}
          onChange={handleChange}
        />
        {tooltip.zoneTooltip && <Tooltip text={tooltip.zoneTooltip} />}
      </div>

      <div className="clock-form__column">
        <label htmlFor="offset" className="clock-form__offset-label">
          Временная зона
        </label>
        <input
          id="offset"
          className="clock-form__offset-input"
          type="text"
          required
          placeholder="сдвиг в часах"
          name="offset"
          value={form.offset}
          onChange={handleChange}
        />
        {tooltip.offsetTooltip && <Tooltip text={tooltip.offsetTooltip} />}
      </div>

      <button className="clock-form__button" type="submit">
        Добавить
      </button>
    </form>
  );
};

export default ClockForm;
