import { useMemo } from "react";
import { Chart } from "react-google-charts";

const Linechart = ({ historicaldata, currency = { name: "usd" }, days = 10 }) => {
  const data = useMemo(() => {
    const rows = [["Date", `Price (${currency.name.toUpperCase()})`]];
    if (!historicaldata?.prices?.length) {
      return rows;
    }

    const formatter = new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      ...(days === 1 ? { hour: "2-digit", minute: "2-digit" } : {}),
    });

    for (const [timestamp, price] of historicaldata.prices) {
      rows.push([formatter.format(new Date(timestamp)), price]);
    }
    return rows;
  }, [historicaldata, currency.name, days]);

  const options = useMemo(
    () => ({
      backgroundColor: "transparent",
      colors: ["#a875ff"],
      curveType: "function",
      legend: {
        position: "top",
        textStyle: { color: "#e3e3e3", fontSize: 13 },
      },
      hAxis: {
        textStyle: { color: "#bcbcd4", fontSize: 11 },
        gridlines: { color: "rgba(255, 255, 255, 0.08)" },
      },
      vAxis: {
        textStyle: { color: "#bcbcd4", fontSize: 11 },
        gridlines: { color: "rgba(255, 255, 255, 0.1)" },
        baselineColor: "rgba(255, 255, 255, 0.2)",
      },
      chartArea: { left: 68, right: 20, top: 36, bottom: 42 },
      tooltip: {
        textStyle: { color: "#1d152f" },
      },
    }),
    []
  );

  if (data.length <= 1) {
    return null;
  }

  return (
    <Chart
      chartType="LineChart"
      data={data}
      options={options}
      width="100%"
      height="100%"
      legendToggle
    />
  );
};

export default Linechart;
