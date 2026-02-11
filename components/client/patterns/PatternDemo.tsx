"use client";

import type { PatternSlug } from "@/lib/data/patterns";
import { StrategyDemo } from "./StrategyDemo";
import { ObserverDemo } from "./ObserverDemo";
import { SingletonDemo } from "./SingletonDemo";
import { FactoryDemo } from "./FactoryDemo";
import { StateDemo } from "./StateDemo";

export function PatternDemo({ slug }: { slug: PatternSlug }) {
  switch (slug) {
    case "strategy":
      return <StrategyDemo />;
    case "observer":
      return <ObserverDemo />;
    case "singleton":
      return <SingletonDemo />;
    case "factory":
      return <FactoryDemo />;
    case "state":
      return <StateDemo />;
    default:
      return <p className="text-muted">No demo for this pattern.</p>;
  }
}
