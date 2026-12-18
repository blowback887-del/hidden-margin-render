import React from "react";
import { Composition, Folder } from "remotion";
import { Ru01Outlets, RU01OUTLETS_DURATION_SEC } from "./videos/Ru01Outlets";
import { T01Restaurants, T01RESTAURANTS_DURATION_SEC } from "./videos/T01Restaurants";
import { T02Sample, T02SAMPLE_DURATION_SEC } from "./videos/T02Sample";
import { T03Price, T03PRICE_DURATION_SEC } from "./videos/T03Price";
import { T04Lens, T04LENS_DURATION_SEC } from "./videos/T04Lens";
import { T01Short, T01SHORT_DURATION_SEC } from "./videos/T01Short";
import { T09Short, T09SHORT_DURATION_SEC } from "./videos/T09Short";
import { T05Prices, T05PRICES_DURATION_SEC } from "./videos/T05Prices";
import { T06Menu, T06MENU_DURATION_SEC } from "./videos/T06Menu";
import { T07Gas, T07GAS_DURATION_SEC } from "./videos/T07Gas";
import { T08Menu, T08MENU_DURATION_SEC } from "./videos/T08Menu";
import { T09Outlet, T09OUTLET_DURATION_SEC } from "./videos/T09Outlet";
import { T10Rest, T10REST_DURATION_SEC } from "./videos/T10Rest";
import { T11BigMac, T11BIGMAC_DURATION_SEC } from "./videos/T11BigMac";
import { T12Pizza, T12PIZZA_DURATION_SEC } from "./videos/T12Pizza";
import { T13Subway, T13SUBWAY_DURATION_SEC } from "./videos/T13Subway";
import { T14RedLobster, T14REDLOBSTER_DURATION_SEC } from "./videos/T14RedLobster";
import { T15Tipping, T15TIPPING_DURATION_SEC } from "./videos/T15Tipping";
import { T16Walmart, T16WALMART_DURATION_SEC } from "./videos/T16Walmart";
import { T17Restaurants, T17RESTAURANTS_DURATION_SEC } from "./videos/T17Restaurants";
import { T18Cars, T18CARS_DURATION_SEC } from "./videos/T18Cars";
import { T19KFC, T19KFC_DURATION_SEC } from "./videos/T19KFC";
import { T20Restaurants, T20RESTAURANTS_DURATION_SEC } from "./videos/T20Restaurants";
import { T21Fee, T21FEE_DURATION_SEC } from "./videos/T21Fee";
import { T22Health, T22HEALTH_DURATION_SEC } from "./videos/T22Health";
import { T23McD, T23MCD_DURATION_SEC } from "./videos/T23McD";
import { T24Tips, T24TIPS_DURATION_SEC } from "./videos/T24Tips";

// Новый канал THEY SAW YOU COMING (15.11.2026): ролики старого канала удалены из репозитория (есть в истории git).
// Образцы кода: src/videos/Ep09Buffet.tsx (план — cloud/gen/ep09.py) и src/videos/TikTok01.tsx — без ассетов, не рендерятся.
export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="TheySawYouComing">
      <Composition id="T08-Menu" component={T08Menu} durationInFrames={Math.round(T08MENU_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T13-Subway" component={T13Subway} durationInFrames={Math.round(T13SUBWAY_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T14-RedLobster" component={T14RedLobster} durationInFrames={Math.round(T14REDLOBSTER_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T15-Tipping" component={T15Tipping} durationInFrames={Math.round(T15TIPPING_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T16-Walmart" component={T16Walmart} durationInFrames={Math.round(T16WALMART_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T17-Restaurants" component={T17Restaurants} durationInFrames={Math.round(T17RESTAURANTS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T18-Cars" component={T18Cars} durationInFrames={Math.round(T18CARS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T19-KFC" component={T19KFC} durationInFrames={Math.round(T19KFC_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T20-Restaurants" component={T20Restaurants} durationInFrames={Math.round(T20RESTAURANTS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T21-Fee" component={T21Fee} durationInFrames={Math.round(T21FEE_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T22-Health" component={T22Health} durationInFrames={Math.round(T22HEALTH_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T23-McD" component={T23McD} durationInFrames={Math.round(T23MCD_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T24-Tips" component={T24Tips} durationInFrames={Math.round(T24TIPS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T12-Pizza" component={T12Pizza} durationInFrames={Math.round(T12PIZZA_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T11-BigMac" component={T11BigMac} durationInFrames={Math.round(T11BIGMAC_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T10-Rest" component={T10Rest} durationInFrames={Math.round(T10REST_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T09-Outlet" component={T09Outlet} durationInFrames={Math.round(T09OUTLET_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T06-Menu" component={T06Menu} durationInFrames={Math.round(T06MENU_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T07-Gas" component={T07Gas} durationInFrames={Math.round(T07GAS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Ru01-Outlets" component={Ru01Outlets} durationInFrames={Math.round(RU01OUTLETS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T04-Lens" component={T04Lens} durationInFrames={Math.round(T04LENS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T05-Prices" component={T05Prices} durationInFrames={Math.round(T05PRICES_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T03-Price" component={T03Price} durationInFrames={Math.round(T03PRICE_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T02-Sample" component={T02Sample} durationInFrames={Math.round(T02SAMPLE_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T01-Restaurants" component={T01Restaurants} durationInFrames={Math.round(T01RESTAURANTS_DURATION_SEC * 30)} fps={30} width={1920} height={1080} />
      <Composition id="T09-Short" component={T09Short} durationInFrames={Math.round(T09SHORT_DURATION_SEC * 30)} fps={30} width={1080} height={1920} />
      <Composition id="T01-Short" component={T01Short} durationInFrames={Math.round(T01SHORT_DURATION_SEC * 30)} fps={30} width={1080} height={1920} />
    </Folder>
  );
};
