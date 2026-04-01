import ActivityCard from "../../ActivityCard/ActivityCard";

export default function MarketStats() {
  const marketStatData = [
    {
      statTitle: "Total Market Cap",
      statValue: "$2.48T",
      statChange: "+2.4%",
    },
    {
      statTitle: "Total Market Cap",
      statValue: "$2.48T",
      statChange: "+2.4%",
    },
    {
      statTitle: "Total Market Cap",
      statValue: "$2.48T",
      statChange: "+2.4%",
    },
    {
      statTitle: "Total Market Cap",
      statValue: "$2.48T",
      statChange: "+2.4%",
    },
  ];

  const nameList = {
    statPrimaryClassName: "",
    statContentClassName: "market-stat",
    statLabelClassName: "market-stat-label",
    statValueClassName: "market-stat-value",
    statChangeClassName: "market-stat-change",
  };

  return (
    <>
      {marketStatData.map((item, key) => {
        return (
          <ActivityCard
            statTitle={item.statTitle}
            statValue={item.statValue}
            statChange={item.statChange}
            classNameList={nameList}
            key={key}
          />
        );
      })}
    </>
  );
}
