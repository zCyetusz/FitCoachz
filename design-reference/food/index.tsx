import React from "react";
import background2 from "./background-2.svg";
import background from "./background.svg";
import bell from "./bell.png";
import front2 from "./front-2.svg";
import front3 from "./front-3.svg";
import front from "./front.svg";
import image from "./image.svg";
import maleUser from "./male-user.png";
import notch from "./notch.svg";
import people from "./people.png";
import prize from "./prize.png";
import rectangle1788 from "./rectangle-1788.svg";
import rectangle1789 from "./rectangle-1789.svg";
import rectangle1790 from "./rectangle-1790.svg";
import rectangle1791 from "./rectangle-1791.svg";
import rectangle1793 from "./rectangle-1793.svg";
import rightSide from "./right-side.png";
import vector2 from "./vector-2.svg";
import vector3 from "./vector-3.svg";
import vector4 from "./vector-4.svg";
import vector6 from "./vector-6.svg";
import vector7 from "./vector-7.svg";

export const Food = (): JSX.Element => {
  const calendarDays = [
    {
      day: "1",
      month: "Feb",
      bgColor: "bg-variable-collection-black",
      textColor: "text-variable-collection-white",
    },
    {
      day: "2",
      month: "Feb",
      bgColor: "bg-[#252525]",
      textColor: "text-[#d9d9d9]",
    },
    {
      day: "2",
      month: "Feb",
      bgColor: "bg-[#252525]",
      textColor: "text-[#d9d9d9]",
    },
    {
      day: "4",
      month: "Feb",
      bgColor: "bg-variable-collection-yello",
      textColor: "text-black",
    },
    {
      day: "5",
      month: "Feb",
      bgColor: "bg-[#252525]",
      textColor: "text-[#d9d9d9]",
    },
    {
      day: "6",
      month: "Feb",
      bgColor: "bg-[#252525]",
      textColor: "text-[#d9d9d9]",
    },
    {
      day: "7",
      month: "Feb",
      bgColor: "bg-variable-collection-black",
      textColor: "text-variable-collection-white",
    },
  ];

  const macronutrients = [
    { label: "P - 10/12g", consumed: 10, total: 12 },
    { label: "C - 10/12g", consumed: 10, total: 12 },
    { label: "F - 10/12g", consumed: 10, total: 12 },
  ];

  const breakfastImages = [
    { src: rectangle1788, alt: "Breakfast item 1" },
    { src: rectangle1789, alt: "Breakfast item 2" },
    { src: rectangle1790, alt: "Breakfast item 3" },
    { src: rectangle1791, alt: "Breakfast item 4" },
  ];

  const navigationItems = [
    { icon: vector6, alt: "Activity", position: "left-[12.62%]" },
    { icon: people, alt: "Community", position: "left-[35.75%]" },
    { icon: vector4, alt: "Profile", position: "left-[57.94%]" },
  ];

  return (
    <div className="overflow-hidden bg-[linear-gradient(0deg,rgba(37,37,37,1)_0%,rgba(37,37,37,1)_100%)] w-full min-w-[428px] h-[926px] relative">
      <div className="absolute top-0 -left-px w-[428px] h-[926px] bg-[#070000e3]" />

      <div className="absolute top-0 left-0 w-[428px] h-[926px] bg-[#070000e3]" />

      <header className="absolute w-full top-0 left-0 h-10 flex bg-black">
        <div className="flex-1 w-[428px] relative">
          <div className="absolute w-[calc(100%_-_209px)] h-[calc(100%_-_10px)] -top-0.5 left-[104px] flex justify-center">
            <img className="mt-0.5 w-[219px] h-7" alt="Notch" src={notch} />
          </div>

          <img
            className="absolute w-[67px] h-[11px] top-[17px] left-[347px]"
            alt="Battery and signal indicators"
            src={rightSide}
          />

          <div className="absolute top-[17px] left-[33px] w-7 h-[11px] bg-[url(/9-41.svg)] bg-[100%_100%]" />
        </div>
      </header>

      <h1 className="absolute top-[81px] left-[42px] w-[180px] h-3.5 flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-2xl tracking-[0] leading-[normal] whitespace-nowrap">
        Food Summary
      </h1>

      <button
        className="absolute top-[85px] left-[318px] w-[26px] h-[31px]"
        aria-label="Rewards"
      >
        <img className="w-full h-full" alt="Prize" src={prize} />
      </button>

      <button
        className="absolute top-[87px] left-[377px] w-7 h-7"
        aria-label="Notifications"
      >
        <img className="w-full h-full" alt="Bell" src={bell} />
      </button>

      <div className="absolute top-[81px] left-[317px] w-[45px] h-3 bg-[url(/circled-2.png)] bg-[100%_100%]" />

      <nav
        className="absolute top-[841px] left-[27px] w-[374px] h-[63px] bg-variable-collection-black rounded-[13px]"
        aria-label="Main navigation"
      >
        <img
          className="absolute w-[6.95%] h-[31.75%] top-[39.68%] left-[59.36%]"
          alt=""
          src={vector7}
        />

        <button
          className="absolute top-[15px] left-80 w-8 h-[39px]"
          aria-label="User profile"
        >
          <img className="w-full h-full" alt="Male user" src={maleUser} />
        </button>

        <div className="absolute top-[13px] left-[211px] w-[47px] h-11 bg-variable-collection-yello rounded-[13px]" />
      </nav>

      <div className="absolute left-[calc(50.00%_-_64px)] bottom-[5px] w-[134px] h-[5px] bg-white rounded-[100px]" />

      <section
        className="absolute top-[139px] left-[33px] w-[362px] h-[55px]"
        aria-label="Calendar week view"
      >
        {calendarDays.map((dayData, index) => {
          const leftPositions = [0, 54, 108, 162, 216, 270, 324];
          return (
            <button
              key={index}
              className={`absolute top-0 w-[38px] h-[55px] ${dayData.bgColor} rounded-[14px]`}
              style={{ left: `${leftPositions[index]}px` }}
              aria-label={`${dayData.month} ${dayData.day}`}
            >
              <div
                className={`absolute top-[10px] left-1/2 -translate-x-1/2 w-4 h-[18px] flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold ${dayData.textColor} text-xl tracking-[0] leading-[normal] whitespace-nowrap`}
              >
                {dayData.day}
              </div>
              <div
                className={`absolute top-[38px] left-1/2 -translate-x-1/2 w-5 h-2 flex items-center justify-center [font-family:'Inter-Regular',Helvetica] font-normal ${dayData.textColor} text-[11px] tracking-[0] leading-[normal] whitespace-nowrap`}
              >
                {dayData.month}
              </div>
            </button>
          );
        })}
      </section>

      <section
        className="absolute top-[231px] left-[26px] w-[376px] h-[184px] bg-[#252525] rounded-[13px]"
        aria-label="Calorie summary"
      >
        <div className="absolute top-[33px] left-40 w-[109px] h-[97px] rotate-[179.57deg]">
          <img
            className="absolute -top-1 -left-1 w-[104px] h-[105px] rotate-[-179.57deg]"
            alt=""
            src={background}
          />

          <img
            className="absolute -top-1 -left-1 w-[104px] h-[105px] rotate-[-179.57deg]"
            alt=""
            src={front}
          />

          <div className="absolute top-[49px] left-[26px] w-20 h-[11px] flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-[#252525] text-[34px] tracking-[0] leading-[normal] whitespace-nowrap">
            730
          </div>

          <div className="absolute top-[60px] left-[37px] w-[23px] h-[11px] flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-[#252525] text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
            /kCal
          </div>
        </div>

        <div className="absolute top-[62px] left-10 w-[102px] h-[23px] flex items-end justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-[19px] tracking-[0] leading-[normal]">
          1456 kcal
        </div>

        <div className="absolute top-[62px] left-[300px] w-[102px] h-[23px] flex items-end justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-[19px] tracking-[0] leading-[normal]">
          2875 kcal
        </div>

        <div className="absolute top-[87px] left-[43px] w-[70px] h-3.5 flex items-center justify-center [font-family:'Inter-Light',Helvetica] font-light text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          Consumed
        </div>

        <div className="absolute top-[85px] left-[300px] w-[70px] h-3.5 flex items-center justify-center [font-family:'Inter-Light',Helvetica] font-light text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          Remaining
        </div>

        {macronutrients.map((macro, index) => {
          const leftPositions = [37, 169, 303];
          const labelLeftPositions = [40, 171, 302];
          const percentage = (macro.consumed / macro.total) * 100;
          return (
            <div key={index}>
              <div
                className="absolute top-[167px] w-[88px] h-1.5 bg-variable-collection-black rounded-[7px]"
                style={{ left: `${leftPositions[index]}px` }}
              />
              <div
                className="absolute top-[167px] h-1.5 bg-variable-collection-yello rounded-[7px]"
                style={{
                  left: `${leftPositions[index]}px`,
                  width: `${(percentage / 100) * 88}px`,
                }}
              />
              <div
                className="absolute top-[146px] w-[70px] h-3.5 flex items-center justify-center [font-family:'Inter-Light',Helvetica] font-light text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap"
                style={{ left: `${labelLeftPositions[index]}px` }}
              >
                {macro.label}
              </div>
            </div>
          );
        })}
      </section>

      <section
        className="absolute top-[434px] left-[27px] w-[177px] h-[140px] bg-[#252525] rounded-[17px]"
        aria-label="Sleep tracking"
      >
        <h3 className="absolute top-[21px] left-[18px] w-[63px] h-3.5 flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-[22px] tracking-[0] leading-[normal] whitespace-nowrap">
          Sleep
        </h3>

        <div className="absolute top-[21px] left-[91px] w-[74px] h-[69px]">
          <img
            className="absolute top-[-5px] left-[-5px] w-[83px] h-[78px]"
            alt=""
            src={image}
          />

          <img
            className="absolute top-[-5px] left-[-5px] w-[83px] h-[78px]"
            alt=""
            src={front2}
          />
        </div>

        <div className="absolute top-[86px] left-[24px] w-[70px] h-[29px] flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-4xl tracking-[0] leading-[normal] whitespace-nowrap">
          5/8
        </div>

        <div className="absolute top-[101px] left-[86px] w-[110px] h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          Hours
        </div>
      </section>

      <section
        className="absolute top-[435px] left-[223px] w-[177px] h-[140px] rounded-[17px] bg-[linear-gradient(0deg,rgba(137,185,0,0.9)_0%,rgba(137,185,0,0.9)_100%),linear-gradient(0deg,rgba(37,37,37,1)_0%,rgba(37,37,37,1)_100%)]"
        aria-label="Water tracking"
      >
        <h3 className="absolute top-[22px] left-[18px] w-[63px] h-3.5 flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-[22px] tracking-[0] leading-[normal] whitespace-nowrap">
          Water
        </h3>

        <div className="absolute top-[22px] left-[91px] w-[74px] h-[69px]">
          <img
            className="absolute top-[-5px] left-[-5px] w-[83px] h-[78px]"
            alt=""
            src={background2}
          />

          <img
            className="absolute top-[-5px] left-[-5px] w-[83px] h-[78px]"
            alt=""
            src={front3}
          />
        </div>

        <div className="absolute top-[87px] left-[24px] w-[70px] h-[29px] flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-4xl tracking-[0] leading-[normal] whitespace-nowrap">
          3/5
        </div>

        <div className="absolute top-[102px] left-[86px] w-[110px] h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          liters
        </div>
      </section>

      <h2 className="absolute top-[604px] left-[27px] w-[209px] h-3.5 flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-2xl tracking-[0] leading-[normal] whitespace-nowrap">
        Daily Food
      </h2>

      <section
        className="absolute top-[651px] left-[26px] w-[375px] h-[168px] bg-variable-collection-yello rounded-[13px]"
        aria-label="Breakfast meals"
      >
        <h3 className="absolute top-[10px] left-[11px] w-[79px] [font-family:'Inter-SemiBold',Helvetica] font-semibold text-black text-base tracking-[0] leading-[normal]">
          Breakfast
        </h3>

        <div className="absolute top-[34px] left-[11px] flex gap-[9px]">
          {breakfastImages.map((item, index) => (
            <img
              key={index}
              className="w-[79px] h-[61px] object-cover"
              alt={item.alt}
              src={item.src}
            />
          ))}
        </div>
      </section>

      <section
        className="absolute top-[773px] left-[26px] w-[375px] h-[68px] bg-[#252525] rounded-[13px]"
        aria-label="AI food calculator"
      >
        <button className="absolute top-[10px] left-[11px] w-[68px] h-[25px] bg-variable-collection-yello rounded-[9px]">
          <span className="absolute top-[5px] left-[8px] w-[52px] h-[15px] flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-variable-collection-black text-base tracking-[0] leading-[normal] whitespace-nowrap">
            Ask AI
          </span>
        </button>

        <p className="absolute top-[41px] left-[11px] w-[292px] h-4 flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-xs tracking-[0] leading-[normal]">
          Take a picture of food and calculate the calories
        </p>

        <button
          className="absolute top-[7px] left-[303px] w-[61px] h-[54px]"
          aria-label="Take photo"
        >
          <img className="w-full h-full" alt="Camera" src={rectangle1793} />

          <div className="absolute top-[11px] left-[14px] w-[34px] h-8 bg-[url(/vector.svg)] bg-[100%_100%]">
            <img
              className="absolute w-[83.33%] h-[75.00%] top-[12.50%] left-[8.33%]"
              alt=""
              src={vector2}
            />

            <img
              className="absolute w-[33.33%] h-[33.33%] top-[37.50%] left-[33.33%]"
              alt=""
              src={vector3}
            />
          </div>
        </button>
      </section>

      <nav
        className="absolute bottom-[7px] left-0 w-full h-[39px]"
        aria-label="Bottom navigation"
      >
        <div className="absolute w-[6.78%] h-[2.27%] top-[93.20%] left-[35.05%] bg-[url(/vector-5.svg)] bg-[100%_100%]" />

        {navigationItems.map((item, index) => (
          <button
            key={index}
            className={`absolute top-[93.20%] ${item.position}`}
            aria-label={item.alt}
          >
            <img
              className={
                index === 0
                  ? "w-[4.67%] h-[2.81%]"
                  : index === 1
                    ? "w-[6.07%] h-[4.21%]"
                    : "w-[6.54%] h-[2.48%]"
              }
              alt={item.alt}
              src={item.icon}
            />
          </button>
        ))}

        <img
          className="absolute w-[6.07%] h-[4.21%] top-[92.44%] left-[35.75%]"
          alt="Community"
          src={people}
        />
      </nav>
    </div>
  );
};
