import type Clock from "../models/Clock";
import "./clockItem.css";
import removeIcon from "../assets/remove-icon.svg";

interface ClockItemProps {
  obj: Clock;
  time: {
    hours: number;
    minutes: number;
    seconds: number;
  };
  onRemove: (clock: Clock) => void;
}

const ClockItem = ({ obj, time, onRemove }: ClockItemProps) => {
  const hoursDegree = (360 / 12) * ((time.hours + Number(obj.offset)) % 12);
  const minutesDegree = (360 / 60) * time.minutes;
  const secondsDegree = (360 / 60) * time.seconds;

  return (
    <li className="clock-item">
      <img
        className="clock-item__remove"
        src={removeIcon}
        alt="Remove Icon"
        onClick={() => onRemove(obj)}
      />
      <h5 className="clock-item__title">{obj.zone}</h5>

      <div className="clock-item__content">
        <span
          className="hour-arrow"
          style={{ transform: `rotate(${hoursDegree}deg)` }}
        ></span>
        <span
          className="minute-arrow"
          style={{ transform: `rotate(${minutesDegree}deg)` }}
        ></span>
        <span
          className="second-arrow"
          style={{ transform: `rotate(${secondsDegree}deg)` }}
        ></span>
      </div>
    </li>
  );
};

export default ClockItem;
