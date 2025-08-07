import { useState } from "react";
import ClockForm from "./components/ClockForm";
import ClockList from "./components/ClockList";
import type Clock from "./models/Clock";

const App = () => {
  const [form, setForm] = useState<Clock>({ zone: "", offset: "" });
  const [clocks, setClocks] = useState<Clock[]>([]);
  const [tooltip, setTooltip] = useState({
    zoneTooltip: "",
    offsetTooltip: "",
  });

  const handleChange = (newForm: Clock) => {
    setForm(newForm);
    setTooltip({ zoneTooltip: "", offsetTooltip: "" });
  };

  const handleSubmit = (newForm: Clock) => {
    if (newForm.zone === "") {
      setForm(newForm);
      setTooltip({ zoneTooltip: "Введите город", offsetTooltip: "" });
      return;
    }

    if (newForm.offset === "") {
      setForm(newForm);
      setTooltip({ zoneTooltip: "", offsetTooltip: "Введите число!" });
      return;
    }

    const added = clocks.find((element) => element.zone === newForm.zone);

    if (added) {
      setForm({ zone: "", offset: "" });
      setTooltip({ zoneTooltip: "Город уже добавлен!", offsetTooltip: "" });
      return;
    }

    setClocks([...clocks, newForm]);
    setForm({ zone: "", offset: "" });
  };

  const handleRemove = (clock: Clock) => {
    setClocks(clocks.filter((element) => element.zone !== clock.zone));
  };

  return (
    <>
      <ClockForm
        form={form}
        tooltip={tooltip}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
      {clocks.length ? (
        <ClockList clocks={clocks} onRemove={handleRemove} />
      ) : null}
    </>
  );
};

export default App;