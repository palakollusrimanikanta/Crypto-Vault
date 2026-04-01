import "./ActivityCard.css";

export default function ActivityCard({
  isPrimary,
  statTitle,
  statValue,
  statChange,
  children,
  statChangeStatus,
  classNameList,
}) {
  return (
    <>
      <div
        className={`${classNameList["statPrimaryClassName"]} ${isPrimary ? "primary" : null}`}
      >
        {children}
        <div className={classNameList["statContentClassName"]}>
          <div className={classNameList["statLabelClassName"]}>{statTitle}</div>
          <div className={classNameList["statValueClassName"]}>{statValue}</div>
          <div
            className={`${classNameList["statChangeClassName"]} ${statChangeStatus}`}
          >
            {statChange}
          </div>
        </div>
      </div>
    </>
  );
}
