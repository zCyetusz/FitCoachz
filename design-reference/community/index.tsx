import React from "react";
import background2 from "./background-2.svg";
import background3 from "./background-3.svg";
import background4 from "./background-4.svg";
import background from "./background.svg";
import barbell from "./barbell.png";
import bell from "./bell.png";
import cycling from "./cycling.png";
import ellipse23 from "./ellipse-23.svg";
import floatingGuru from "./floating-guru.png";
import foot from "./foot.png";
import footsteps from "./footsteps.png";
import front2 from "./front-2.svg";
import front3 from "./front-3.svg";
import front4 from "./front-4.svg";
import front5 from "./front-5.svg";
import front from "./front.svg";
import image1 from "./image.svg";
import line12 from "./line-1-2.svg";
import line13 from "./line-1-3.svg";
import line1 from "./line-1.svg";
import maleUser from "./male-user.png";
import notch from "./notch.svg";
import people from "./people.png";
import prize from "./prize.png";
import rectangle1713 from "./rectangle-1713.png";
import rectangle17472 from "./rectangle-1747-2.svg";
import rectangle17473 from "./rectangle-1747-3.svg";
import rectangle17474 from "./rectangle-1747-4.svg";
import rectangle1747 from "./rectangle-1747.svg";
import rightSide from "./right-side.png";
import running from "./running.png";
import vector from "./vector.svg";
import womanAthlete from "./woman-athlete.png";

const programsData = [
  {
    id: 1,
    name: "Jog",
    icon: womanAthlete,
    iconAlt: running,
    bgColor: "bg-[#c7f000]",
    textColor: "text-black",
  },
  {
    id: 2,
    name: "Yoga",
    icon: floatingGuru,
    bgColor: "bg-[#252525]",
    textColor: "text-white",
  },
  {
    id: 3,
    name: "Cycling",
    icon: cycling,
    bgColor: "bg-[#252525]",
    textColor: "text-white",
  },
  {
    id: 4,
    name: "Workout",
    icon: barbell,
    bgColor: "bg-[#252525]",
    textColor: "text-white",
  },
];

const activityCardsData = [
  {
    id: 1,
    image: rectangle1747,
    title: "Morning Routine",
    subtitle: "Hours",
    backgroundImage: image1,
    frontImage: front2,
  },
  {
    id: 2,
    image: rectangle17472,
    title: "Morning Routine",
    subtitle: "Hours",
    backgroundImage: background2,
    frontImage: front3,
  },
  {
    id: 3,
    image: rectangle17473,
    title: "Cardio Run",
    subtitle: "Hours",
    backgroundImage: background3,
    frontImage: front4,
  },
];

export const Activity = (): JSX.Element => {
  return (
    <div className="bg-[linear-gradient(0deg,rgba(37,37,37,1)_0%,rgba(37,37,37,1)_100%)] w-full min-w-[428px] h-[926px] relative">
      <div className="absolute top-0 left-0 w-[428px] h-[926px] bg-[#070000e3]" />

      <div className="absolute top-[703px] left-[27px] w-[374px] h-[196px] bg-[#252525] rounded-[13px]" />

      <header className="absolute w-full top-0 left-0 h-10 flex bg-black">
        <div className="flex-1 w-[428px] relative">
          <div className="absolute w-[calc(100%_-_209px)] h-[calc(100%_-_10px)] -top-0.5 left-[104px] flex justify-center">
            <img className="mt-0.5 w-[219px] h-7" alt="Notch" src={notch} />
          </div>

          <img
            className="absolute w-[67px] h-[11px] top-[17px] left-[347px]"
            alt="Right side"
            src={rightSide}
          />

          <div className="absolute top-[17px] left-[33px] w-7 h-[11px] bg-[url(/9-41.svg)] bg-[100%_100%]" />
        </div>
      </header>

      <section
        className="absolute top-[66px] left-[26px] w-[380px] h-[57px]"
        aria-label="User profile"
      >
        <img
          className="absolute top-0 left-0 w-[57px] h-[57px] object-cover"
          alt="User profile"
          src={ellipse23}
        />

        <div className="absolute top-[7px] left-[68px] w-[110px] h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-variable-collection-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          Welcome Back!!!
        </div>

        <h1 className="absolute top-[28px] left-[68px] w-[148px] h-3.5 flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] whitespace-nowrap">
          Mr.Fugazi
        </h1>

        <img
          className="absolute top-[21px] left-[289px] w-8 h-[29px]"
          alt="Prize"
          src={prize}
        />

        <button
          className="absolute top-[21px] left-[353px] w-[27px] h-[27px]"
          aria-label="Notifications"
        >
          <img className="w-full h-full" alt="Bell" src={bell} />
        </button>

        <div className="absolute top-[15px] left-[291px] w-[45px] h-3 bg-[url(/circled-2.png)] bg-[100%_100%]" />
      </section>

      <section
        className="absolute top-[136px] left-6 w-[376px] h-[71px]"
        aria-label="Workout progress banner"
      >
        <img
          className="absolute top-0 left-0 w-[376px] h-[71px]"
          alt="Workout progress background"
          src={rectangle1713}
        />

        <h2 className="absolute top-[15px] left-[15px] w-[209px] h-3.5 [font-family:'Inter-SemiBold',Helvetica] font-semibold text-xl whitespace-nowrap flex items-center justify-center text-white tracking-[0] leading-[normal]">
          Workout Progress !
        </h2>

        <div className="absolute top-0 left-[309px] w-14 h-14 rounded-[28px] bg-[linear-gradient(116deg,rgba(199,240,0,1)_20%,rgba(137,185,0,0.9)_100%)]" />

        <div className="absolute top-0 left-[304px] w-[33px] h-[30px] bg-[#252525]" />

        <div className="absolute top-[14px] left-[314px] w-11 h-11 bg-[#2f2d2c] rounded-[22px]" />

        <div className="absolute top-[31px] left-[324px] w-12 h-3.5 flex items-center justify-center [font-family:'Josefin_Sans-Light',Helvetica] font-light text-white text-[17px] tracking-[0] leading-[normal] whitespace-nowrap">
          75%
        </div>

        <div className="absolute top-[38px] left-[15px] w-[110px] h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          14 Exercise left
        </div>
      </section>

      <section
        className="absolute top-[220px] left-6 w-[178px] h-[199px] bg-variable-collection-yello rounded-[17px]"
        aria-label="Calories"
      >
        <h3 className="absolute top-[20px] left-[7px] w-[87px] h-3.5 flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-[#252525] text-xl tracking-[0] leading-[normal] whitespace-nowrap">
          Calories
        </h3>

        <div className="absolute top-[60px] left-[34px] w-[150px] h-[124px]">
          <img
            className="absolute -top-1 -left-1 w-[140px] h-[132px]"
            alt="Calories background"
            src={background4}
          />

          <img
            className="absolute -top-1 -left-1 w-[140px] h-[132px]"
            alt="Calories front"
            src={front5}
          />

          <div className="top-[62px] left-9 w-[110px] h-3.5 items-end [font-family:'Inter-Regular',Helvetica] font-normal text-[#252525] text-[34px] absolute flex justify-center tracking-[0] leading-[normal] whitespace-nowrap">
            730
          </div>

          <div className="absolute top-[76px] left-[51px] w-8 h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-[#252525] text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
            /kCal
          </div>
        </div>

        <div className="absolute w-[5.37%] h-[3.18%] top-[25.05%] left-[39.25%] bg-[url(/vector-2.svg)] bg-[100%_100%]" />
      </section>

      <section
        className="absolute top-[220px] left-[222px] w-[178px] h-[140px] bg-[#252525] rounded-[17px]"
        aria-label="Steps"
      >
        <img
          className="absolute top-[12px] left-[75px] w-[47px] h-[29px]"
          alt="Foot"
          src={foot}
        />

        <img
          className="absolute top-[12px] left-[58px] w-[46px] h-[29px]"
          alt="Footsteps"
          src={footsteps}
        />

        <h3 className="absolute top-[56px] left-[62px] w-[63px] h-3.5 flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-xl tracking-[0] leading-[normal] whitespace-nowrap">
          Steps
        </h3>

        <div className="top-[85px] left-[58px] w-[70px] h-[29px] items-center [font-family:'Inter-Light',Helvetica] font-light text-white text-4xl absolute flex justify-center tracking-[0] leading-[normal] whitespace-nowrap">
          230
        </div>
      </section>

      <section
        className="absolute top-[373px] left-[222px] w-[178px] h-[199px]"
        aria-label="Session"
      >
        <img
          className="w-[178px] h-[199px] absolute object-cover"
          alt="Session"
          src={rectangle17474}
        />

        <div className="absolute top-[172px] left-[53px] w-[75px] h-5 bg-[#d0cbcb] rounded-2xl" />

        <div className="absolute top-[178px] left-[66px] w-[50px] h-2 flex items-center justify-center [font-family:'Inter-ExtraLight',Helvetica] font-extralight text-variable-collection-black text-[13px] tracking-[0] leading-[normal] whitespace-nowrap">
          Session
        </div>
      </section>

      <section
        className="absolute top-[432px] left-[26px] w-[178px] h-[140px] bg-[#252525] rounded-[17px]"
        aria-label="Sleep"
      >
        <h3 className="absolute top-[21px] left-[16px] w-[63px] h-3.5 flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-[22px] tracking-[0] leading-[normal] whitespace-nowrap">
          Sleep
        </h3>

        <div className="absolute top-[21px] left-[89px] w-[74px] h-[69px]">
          <img
            className="absolute top-[-5px] left-[-5px] w-[83px] h-[78px]"
            alt="Sleep background"
            src={background}
          />

          <img
            className="absolute top-[-5px] left-[-5px] w-[83px] h-[78px]"
            alt="Sleep front"
            src={front}
          />
        </div>

        <div className="absolute top-[86px] left-[15px] w-[70px] h-[29px] flex items-center justify-center [font-family:'Inter-Medium',Helvetica] font-medium text-white text-4xl tracking-[0] leading-[normal] whitespace-nowrap">
          5/8
        </div>

        <div className="top-[101px] left-[84px] absolute w-[110px] h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          Hours
        </div>
      </section>

      <section
        className="absolute top-[604px] left-[26px] w-[376px] h-[83px]"
        aria-label="Programs"
      >
        <h2 className="absolute top-0 left-0 w-[209px] h-3.5 flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] whitespace-nowrap">
          Programs
        </h2>

        <div className="absolute top-[25px] left-0 w-[376px] h-[58px] flex gap-[19px]">
          {programsData.map((program, index) => (
            <button
              key={program.id}
              className={`w-[79px] h-[58px] ${program.bgColor} rounded-[13px] relative`}
              aria-label={program.name}
            >
              <img
                className="absolute top-[8px] left-[26px] w-7 h-7"
                alt={program.name}
                src={program.icon}
              />
              {index === 0 && (
                <img
                  className="absolute top-[4px] left-[23px] w-[37px] h-7"
                  alt="Running"
                  src={program.iconAlt}
                />
              )}
              <div
                className={`absolute top-[38px] left-1/2 -translate-x-1/2 flex items-center justify-center [font-family:'Inter-${index === 0 ? "Medium" : "Regular"}',Helvetica] ${index === 0 ? "font-medium" : "font-normal"} ${program.textColor} text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap`}
              >
                {program.name}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section
        className="absolute top-[718px] left-[38px] w-[355px] h-[184px]"
        aria-label="Activity cards"
      >
        {activityCardsData.map((card, index) => (
          <article
            key={card.id}
            className="absolute w-[355px] h-[83px]"
            style={{ top: `${index * 96}px`, left: index === 0 ? "0" : "1px" }}
          >
            <div className="absolute top-0 left-0 w-[351px] h-[83px] bg-variable-collection-black rounded-[9px]" />

            <img
              className={`absolute ${index === 0 ? "top-[5px] left-[5px] w-[83px] h-[73px]" : index === 1 ? "top-1.5 left-[9px] w-[89px] h-[76px]" : "top-1 left-1 w-[82px] h-[76px]"} object-cover`}
              alt={card.title}
              src={card.image}
            />

            <img
              className={`absolute ${index === 0 ? "top-[5px] left-28" : "top-[7px] left-[113px]"} w-px h-[73px] object-cover`}
              alt="Line"
              src={index === 0 ? line1 : index === 1 ? line12 : line13}
            />

            <div className="absolute top-[17px] left-[284px] w-12 h-[45px]">
              <img
                className="absolute -top-px -left-px w-[50px] h-[47px]"
                alt="Background"
                src={card.backgroundImage}
              />

              <img
                className="absolute -top-px -left-px w-[50px] h-[47px]"
                alt="Front"
                src={card.frontImage}
              />
            </div>

            <h3
              className={`absolute ${index === 0 ? "top-5 left-[123px]" : "top-[22px] left-[124px]"} w-[134px] h-3.5 flex items-center justify-center [font-family:'Inter-Light',Helvetica] font-light text-white text-base tracking-[0] leading-[normal] whitespace-nowrap`}
            >
              {card.title}
            </h3>

            <div
              className={`${index === 0 ? "top-[45px] left-[124px]" : "top-[47px] left-[125px]"} absolute w-[110px] h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap`}
            >
              {card.subtitle}
            </div>
          </article>
        ))}
      </section>

      <nav
        className="absolute top-[843px] left-[27px] w-[376px] h-[63px] bg-variable-collection-black rounded-[13px] shadow-[11px_4px_5px_#00000040]"
        aria-label="Main navigation"
      >
        <button
          className="absolute top-2.5 left-[13px] w-[47px] h-11 bg-variable-collection-yello rounded-[13px]"
          aria-label="Running"
        >
          <img
            className="absolute top-[3px] left-[8px] w-[30px] h-10"
            alt="Running"
            src={running}
          />
        </button>

        <button
          className="absolute top-3.5 left-[124px] w-[26px] h-[39px]"
          aria-label="People"
        >
          <img className="w-full h-full" alt="People" src={people} />
        </button>

        <button
          className="absolute top-3.5 left-[322px] w-8 h-[39px]"
          aria-label="Profile"
        >
          <img className="w-full h-full" alt="Male user" src={maleUser} />
        </button>

        <button
          className="absolute w-[6.15%] h-[28.57%] top-[38.10%] left-[59.63%]"
          aria-label="Statistics"
        >
          <img className="w-full h-full" alt="Vector" src={vector} />
        </button>
      </nav>

      <div className="absolute left-[calc(50.00%_-_67px)] bottom-2.5 w-[134px] h-[5px] bg-white rounded-[100px]" />
    </div>
  );
};
