import { useEffect, useState } from "react";
import type Clock from "../models/Clock";
import ClockItem from "./ClockItem";
import "./clockList.css";

interface ClockListProps {
  clocks: Clock[];
  onRemove: (clock: Clock) => void;
}

const ClockList = ({ clocks, onRemove }: ClockListProps) => {
  const [time, setTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const getCurrentTime = () => {
    const date = new Date();
    setTime({
      hours: date.getUTCHours(),
      minutes: date.getUTCMinutes(),
      seconds: date.getUTCSeconds(),
    });
  };

  useEffect(() => {
    getCurrentTime();
    const interval = setInterval(getCurrentTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const items = clocks.map((obj) => (
    <ClockItem key={obj.zone} obj={obj} time={time} onRemove={onRemove} />
  ));

  return <ul className="clock-list">{items}</ul>;
};

export default ClockList;
