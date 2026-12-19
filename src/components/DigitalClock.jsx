import { useEffect, useState } from "react";

function DigitalClock() {
  const [dateTime, setDateTime] = useState(
    new Date()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const time = dateTime.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }
  );

  const date = dateTime.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <section className="clock-section">

      <div className="clock-dot"></div>

      <div>
        <div className="clock-time">
          {time}
        </div>

        <div className="clock-date">
          {date}
        </div>
      </div>

    </section>
  );
}

export default DigitalClock;