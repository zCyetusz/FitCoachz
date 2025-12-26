import React from "react";
import bell from "./bell.png";
import ellipse232 from "./ellipse-23-2.svg";
import ellipse23 from "./ellipse-23.svg";
import group3154 from "./group-3154.png";
import line2 from "./line-2.svg";
import menuVertical from "./menu-vertical.png";
import notch from "./notch.svg";
import prize from "./prize.png";
import rectangle1713 from "./rectangle-1713.png";
import rectangle1765 from "./rectangle-1765.svg";
import rightSide from "./right-side.png";
import thumbsUp from "./thumbs-up.png";
import vector2 from "./vector-2.svg";
import vector3 from "./vector-3.svg";
import vector5 from "./vector-5.svg";
import vector6 from "./vector-6.svg";
import vector7 from "./vector-7.svg";
import vector from "./vector.svg";

export const Feed = (): JSX.Element => {
  const feedPost = {
    author: "John wick",
    timeAgo: "12 hours",
    content:
      '"Its gonna hurt so bad that you\'ll do it again and again.\nbecause your kinda...."',
    image: rectangle1765,
    avatar: ellipse23,
    likes: 24,
    comments: 15,
    shares: 12,
  };

  return (
    <div className="overflow-hidden bg-[linear-gradient(0deg,rgba(37,37,37,1)_0%,rgba(37,37,37,1)_100%)] w-full min-w-[428px] h-[926px] relative">
      <div className="absolute -top-0.5 -left-px w-[428px] h-[926px] bg-[#070000e3]" />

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

      <h1 className="absolute top-[94px] left-[33px] w-[89px] h-3.5 flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-2xl tracking-[0] leading-[normal] whitespace-nowrap">
        Friends
      </h1>

      <button
        className="absolute top-[87px] left-[315px] w-8 h-[29px]"
        aria-label="Prize"
      >
        <img className="w-full h-full" alt="Prize" src={prize} />
      </button>

      <button
        className="absolute top-[87px] left-[379px] w-[27px] h-[27px]"
        aria-label="Notifications"
      >
        <img className="w-full h-full" alt="Bell" src={bell} />
      </button>

      <div className="absolute top-[81px] left-[317px] w-[45px] h-3 bg-[url(/circled-2.png)] bg-[100%_100%]" />

      <img
        className="absolute top-[134px] left-6 w-[376px] h-[54px]"
        alt="Rectangle"
        src={rectangle1713}
      />

      <nav className="absolute top-[140px] left-[30px] w-[362px] h-[41px] flex gap-[29px]">
        <button className="w-[169px] h-[41px] bg-[#c7f000] rounded-[9px] flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-variable-collection-black text-xl tracking-[0] leading-[normal] whitespace-nowrap">
          Feed
        </button>

        <button className="w-[164px] h-[41px] flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] whitespace-nowrap">
          Progress
        </button>
      </nav>

      <article className="absolute top-[217px] left-[26px] w-[382px] h-[412px]">
        <img
          className="absolute top-0 left-0 w-[52px] h-[52px] object-cover rounded-full"
          alt={feedPost.author}
          src={feedPost.avatar}
        />

        <time className="top-[35px] left-[63px] w-[110px] h-3.5 flex items-end justify-center [font-family:'Inter-Regular',Helvetica] font-normal text-variable-collection-white text-[12.8px] whitespace-nowrap absolute tracking-[0] leading-[normal]">
          {feedPost.timeAgo}
        </time>

        <h2 className="absolute top-3 left-[63px] w-[105px] h-3.5 flex items-center justify-center [font-family:'Inter-SemiBold',Helvetica] font-semibold text-white text-xl tracking-[0] leading-[normal] whitespace-nowrap">
          {feedPost.author}
        </h2>

        <button
          className="absolute top-3 left-[346px] w-7 h-7"
          aria-label="More options"
        >
          <img
            className="w-full h-full"
            alt="Menu vertical"
            src={menuVertical}
          />
        </button>

        <div className="absolute top-[72px] left-0 w-[376px] h-[340px] bg-[#252525] rounded-[13px]">
          <img
            className="absolute top-16 left-0 w-[374px] h-[284px] object-cover"
            alt=""
            src={feedPost.image}
          />

          <p className="absolute top-[13px] left-[7px] w-[353px] [font-family:'Inter-Medium',Helvetica] font-medium text-white text-[12.8px] tracking-[0] leading-[normal]">
            &quot;Its gonna hurt so bad that you&apos;ll do it again and again.
            <br />
            because your kinda....&quot;
          </p>
        </div>
      </article>

      <div className="absolute top-[635px] left-[26px] flex items-center gap-2">
        <button className="flex items-center gap-1" aria-label="Like">
          <img className="w-3.5 h-[15px]" alt="Thumbs up" src={thumbsUp} />
          <img className="w-[13px] h-0" alt="" src={vector} />
          <span className="w-3.5 [font-family:'Inter-Regular',Helvetica] font-normal text-[#ffffffcf] text-[10px] tracking-[0] leading-[normal]">
            {feedPost.likes}
          </span>
        </button>

        <button
          className="flex items-center gap-1 ml-[19px]"
          aria-label="Comment"
        >
          <div className="w-[13px] h-3.5 bg-[url(/image.svg)] bg-[100%_100%]">
            <img
              className="absolute w-[75.00%] h-[75.00%] top-[12.50%] left-[12.50%]"
              alt=""
              src={vector2}
            />
          </div>
          <span className="w-3.5 [font-family:'Inter-Regular',Helvetica] font-normal text-[#ffffffcf] text-[10px] tracking-[0] leading-[normal]">
            {feedPost.comments}
          </span>
        </button>

        <button
          className="flex items-center gap-1 ml-auto absolute left-[343px]"
          aria-label="Share"
        >
          <img className="w-[13px] h-0" alt="" src={vector3} />
          <span className="w-3.5 [font-family:'Inter-Regular',Helvetica] font-normal text-[#ffffffcf] text-[10px] tracking-[0] leading-[normal]">
            {feedPost.shares}
          </span>
        </button>
      </div>

      <img
        className="absolute top-[679px] left-[26px] w-[374px] h-px object-cover"
        alt=""
        src={line2}
      />

      <img
        className="absolute top-[calc(50.00%_+_381px)] left-[calc(50.00%_-_187px)] w-[374px] h-[63px]"
        alt="Group"
        src={group3154}
      />

      <div className="absolute left-[calc(50.00%_-_64px)] bottom-[5px] w-[134px] h-[5px] bg-white rounded-[100px]" />

      <section className="absolute top-[749px] left-[26px] w-[376px] h-20 bg-[#252525] rounded-[13px]">
        <div className="absolute top-[11px] left-[7px] w-[7px] h-[7px] bg-variable-collection-yello rounded-[3.5px]" />

        <h3 className="top-[7px] left-5 w-[97px] [font-family:'Inter-Medium',Helvetica] font-medium text-white text-[13px] absolute tracking-[0] leading-[normal]">
          26 ONLINE
        </h3>

        <button className="absolute top-[8px] left-[319px] w-[47px] h-3.5 flex items-center justify-center [font-family:'Inter-Light',Helvetica] font-light text-white text-[12.8px] tracking-[0] leading-[normal] whitespace-nowrap">
          See all
        </button>

        <img
          className="absolute top-[30px] left-[11px] w-10 h-10 object-cover rounded-full"
          alt=""
          src={ellipse232}
        />

        <div className="absolute top-[37px] left-[61px] w-[305px] h-[30px] bg-variable-collection-black rounded-[9px] flex items-center">
          <input
            type="text"
            placeholder="Share your thoughts....."
            className="w-[225px] h-3.5 ml-[11px] [font-family:'Inter-Light',Helvetica] font-light text-white text-[12.8px] tracking-[0] leading-[normal] bg-transparent"
            aria-label="Share your thoughts"
          />

          <button
            className="ml-auto mr-[11px] w-[21px] h-[21px] bg-[url(/vector-4.svg)] bg-[100%_100%]"
            aria-label="Add photo"
          >
            <img
              className="absolute w-[83.33%] h-[75.00%] top-[12.50%] left-[8.33%]"
              alt=""
              src={vector5}
            />

            <img
              className="absolute w-[33.33%] h-[33.33%] top-[37.50%] left-[33.33%]"
              alt=""
              src={vector6}
            />
          </button>

          <button className="mr-[11px]" aria-label="Share">
            <img className="w-[14px] h-0" alt="" src={vector7} />
          </button>
        </div>
      </section>
    </div>
  );
};
