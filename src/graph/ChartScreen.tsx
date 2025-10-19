"use client";

import React from 'react'
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";

import {
  Card,
  CardContent,

} from "../components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../components/ui/chart";
import type {  UserTransactionData } from "../interfaces";
import moment from "moment";

export const description = "A curved line chart";

export const ChartLineComponent: React.FC<{ userTransactions?: UserTransactionData[] }> = ({ userTransactions, }) => {
  const data = React.useMemo(() => {
    if (Array.isArray(userTransactions) && userTransactions.length > 0) {
      return userTransactions.map((el: UserTransactionData) => ({
        date: moment(el.date).format("MMM DD, YYYY"),
        amount: typeof el.amount === 'number' ? el.amount : 0,
      }));
    }
    
    return [
      {
        date: moment().format("MMM DD, YYYY"),
        amount: 0,
      },
    ];
  }, [userTransactions]);




  const chartConfig = {
    desktop: {
      label: "Amount",
      color: "#FF5403", 
    },
  } satisfies ChartConfig;

  return (
    <Card className="border-0 mt-10 shadow-none w-full -z-100">
      <CardContent className="px-8 pb-4">
        <ChartContainer config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={data}
            margin={{
              left: 30,
              right: 30,
              bottom: 0,
              top: 5,
            }}
            height={320}
            width={800}
          >
            <CartesianGrid vertical={false} horizontal={false} />
            <XAxis
              dataKey="date"
              tickLine={true}
              axisLine={{ stroke: "#DBDEE5" }}
              tickMargin={1}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Line
              dataKey="amount"
              type="monotone"
              stroke="#FF5403"
              strokeWidth={2}
              dot={true}
              isAnimationActive={true}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default function ChartScreen() {
  return (
    <div className="p-6">
      <ChartLineComponent />
    </div>
  );
}
