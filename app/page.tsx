"use client";
import Image from "next/image";
import {
  AppShell,
  Burger,
  Container,
  Text,
  Box,
  Grid,
  Flex,
  Button,
  Divider,
  NavLink,
  Input,
  Accordion,
} from "@mantine/core";
import { useState } from "react";
import { BarChart, DonutChart, LineChart } from "@mantine/charts";
import { data } from "./data";
import { data1 } from "./doughnutdata";
import { linedata } from "./linedata";
import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";

import {
  IconBellFilled,
  IconPointFilled,
  IconArrowDown,
  IconArrowUp,
  IconCircleLetterGFilled,
  IconPhoto,
  IconWashDryDip,
  IconShoppingCartMinus,
  IconClipboardText,
  IconBubbleText,
  IconSettings,
  IconWallet,
  IconUserFilled,
  IconInfoSquareRoundedFilled,
  IconBurger,
} from "@tabler/icons-react";

// const [opened, setOpen] = useState(false);

// const ontoggle = () => setOpen(!open);

export default function Home() {
  return (
    <AppShell
      // padding="md"
      // header={{ height: 60 }}
      // navbar={{
      //   width: 300,
      //   breakpoint: "sm",
      //   // collapsed: { mobile: !opened },
      // }}
      padding="md"
      header={{ height: 60 }}
      navbar={{ width: 300, breakpoint: "sm" }}
      styles={{
        main: {
          height: "100vh",
          overflow: "hidden",
        },
      }}
    >
      <AppShell.Header>
        {/* <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" /> */}
        <Input placeholder="Search" style={{ width: 600, marginLeft: 350 }} />
        <Flex
          align="center"
          style={{
            marginLeft: 300,
            float: "right",
            marginBottom: 70,
            width: 200,
            marginRight: 20,
            // marginTop: 20,
          }}
        >
          <Accordion
            variant="filled"
            radius="md"
            defaultValue="photos"
            style={{ width: 600 }}
          >
            <Accordion.Item value="photos">
              <Accordion.Control
                icon={
                  <IconBurger
                    size={12}
                    stroke={1.5}
                    // color="var(--mantine-color-dimmed)"
                  />
                }
              >
                Delicious Burger
              </Accordion.Control>
              <IconBellFilled
                size={12}
                stroke={1.5}
                // color="var(--mantine-color-dimmed)"
              />
              {/* <Accordion.Panel>Content</Accordion.Panel> */}
            </Accordion.Item>
          </Accordion>
        </Flex>
      </AppShell.Header>
      <AppShell.Navbar style={{ paddingTop: 20, backgroundColor: "#F1F2F7" }}>
        <Flex align="center" style={{ color: "#5A67BA", marginLeft: 10 }}>
          <IconCircleLetterGFilled />
          <div
            style={{
              paddingLeft: 20,
              color: "#5A67BA",
              fontSize: 14,
              fontWeight: 700,
              paddingTop: 10,
              height: 40,
            }}
          >
            GOODFOOD
          </div>
        </Flex>
        <Flex direction="column" align="center">
          <Box
            style={{
              // border: "1px solid #C8CBD9",
              width: 250,
              padding: 10,
            }}
          >
            <Text>Menu</Text>
            <Flex align="center">
              <IconWashDryDip style={{ color: "#A6ABC8" }} />
              <NavLink label="Dashboard" href="#required-for-focus" />
            </Flex>
            <Flex align="center">
              <IconShoppingCartMinus style={{ color: "#A6ABC8" }} />
              <NavLink label="Food Order" href="#required-for-focus" />
            </Flex>
            <Flex align="center">
              <IconClipboardText style={{ color: "#A6ABC8" }} />
              <NavLink label="Manage Menu" href="#required-for-focus" />
            </Flex>
            <Flex align="center">
              <IconBubbleText style={{ color: "#A6ABC8" }} />
              <NavLink label="Customer Review" href="#required-for-focus" />
            </Flex>
          </Box>
          <Box
            style={{
              // border: "1px solid #C8CBD9",
              width: 250,
              padding: 10,
            }}
          >
            <Text>Others</Text>

            <Flex align="center">
              <IconSettings style={{ color: "#A6ABC8" }} />
              <NavLink label="Settings" href="#required-for-focus" />
            </Flex>
            <Flex align="center">
              <IconWallet style={{ color: "#A6ABC8" }} />
              <NavLink label="Payment" href="#required-for-focus" />
            </Flex>
            <Flex align="center">
              <IconUserFilled style={{ color: "#A6ABC8" }} />
              <NavLink label="Accounts" href="#required-for-focus" />
            </Flex>
            <Flex align="center">
              <IconInfoSquareRoundedFilled style={{ color: "#A6ABC8" }} />
              <NavLink label="Help" href="#required-for-focus" />
            </Flex>
          </Box>
        </Flex>
        {/* </NavLink> */}
      </AppShell.Navbar>

      <AppShell.Main
        // h="100vh"
        style={{ height: "100%", overflowY: "auto" }}
        //  style={{ overflow: "hidden" }}
      >
        {" "}
        <Text size="xl" fw={700}>
          DashBoard
        </Text>
        <Divider my="md" orientation="vertical" style={{ color: "red" }} />
        <Box>
          <Grid gutter={{ base: 5, xs: "md", md: "xl", xl: 50 }}>
            <Divider
              my="md"
              orientation="horizontal"
              style={{ color: "red" }}
            />
            <Grid.Col
              span={7}
              h={519}
              w={819}
              // style={{ border: "1px solid #C8CBD9" }}
            >
              <Flex justify="space-between">
                <Text>Revenue</Text>
                <Button
                  style={{ color: "#5A6ACF", backgroundColor: "#DDE4F0" }}
                >
                  View Report
                </Button>
              </Flex>
              <Text size="xl" fw={700}>
                IDR 7.852.000
              </Text>
              <Text size="sm" color="dimmed">
                <Text span color="#149D52">
                  <IconArrowUp /> 2.1%{" "}
                </Text>
                vs last week
              </Text>
              <Text color="dimmed" p={7}>
                Sales from 1-12 Dec, 2020
              </Text>
              <Box>
                {" "}
                <BarChart
                  h={300}
                  data={data}
                  dataKey="month"
                  series={[
                    { name: "Smartphones", color: "#5A6ACF" },
                    { name: "Laptops", color: "#E6E8EC" },
                  ]}
                  tickLine="y"
                  withYAxis={false}
                />
              </Box>
              <Flex gap={20} my={10}>
                <IconPointFilled color="#5A6ACF" /> <Text>Last 6 days</Text>
                <IconPointFilled color="#E6E8EC" /> <Text>Last Week</Text>
              </Flex>
            </Grid.Col>
            <Divider my="md" orientation="vertical" style={{ color: "red" }} />

            <Grid.Col
              span={4}
              h={100}
              // style={{ border: "1px solid #C8CBD9" }}
            >
              <Flex justify="space-between">
                <Text>Order Time</Text>
                <Button color="#5A6ACF">View Report</Button>
              </Flex>
              <Text color="dimmed" p={7}>
                From 1-6 Dec, 2020
              </Text>
              <Box
                style={{
                  // border: "1px solid #C8CBD9",
                  marginLeft: 90,
                  marginTop: 50,
                }}
              >
                <DonutChart data={data1} withTooltip={false} />
              </Box>
              <Flex gap={20} my={80}>
                <IconPointFilled color="#5A6ACF" />{" "}
                <Text h={20}>
                  Afternoon <Text c={"dimmed"}>40%</Text>
                </Text>
                <IconPointFilled color="#8593ED" />{" "}
                <Text h={20}>
                  Evening <Text c={"dimmed"}>32%</Text>
                </Text>
                <IconPointFilled color="#E6E8EC" />{" "}
                <Text h={20}>
                  Morning <Text c={"dimmed"}>28%</Text>
                </Text>
              </Flex>
            </Grid.Col>
            <Divider
              my="md"
              orientation="horizontal"
              style={{ color: "red" }}
            />

            <Grid.Col span={6} h={700} style={{ border: "1px solid #C8CBD9" }}>
              <Text>Your Rating</Text>
              <Text color="dimmed" py={10}>
                Lorem ipsum dolor sit amet, consectetur
              </Text>
            </Grid.Col>
            {/*  */}
            <Grid.Col span={3} h={700} style={{ border: "1px solid #C8CBD9" }}>
              <Text>Most Ordered Food</Text>

              <Text color="dimmed" p={7}>
                Adipiscing elit, sed do eiusmod tempor
              </Text>
              <Flex justify="space-between">
                <Text>Fresh Salad Bowl</Text>
                <Text color="#273240">IDR 45.000</Text>
              </Flex>
              <Divider my="md" />
              <Flex justify="space-between">
                <Text>Chicken Noodles</Text>
                <Text color="#273240">IDR 75.000</Text>
              </Flex>
              <Divider my="md" />
              <Flex justify="space-between">
                <Text>Smoothie Fruits</Text>
                <Text color="#273240">IDR 45.000</Text>
              </Flex>
              <Divider my="md" />
              <Flex justify="space-between">
                <Text>Hot Chicken Wings</Text>
                <Text color="#273240">IDR 45.000</Text>
              </Flex>
              <Divider my="md" />
            </Grid.Col>
            {/*  */}
            <Grid.Col span={3} h={700} style={{ border: "1px solid #C8CBD9" }}>
              <Flex justify="space-between">
                <Text>Order Time</Text>
                <Button color="#5A6ACF">View Report</Button>
              </Flex>
              <Text size="xl" fw={700}>
                2.568
              </Text>
              <Text size="sm" color="dimmed">
                <Text span color="#F2383A">
                  <IconArrowDown /> 2.1%{" "}
                </Text>
                vs last week
              </Text>
              <Text color="dimmed" p={7}>
                Sales from 1-6 Dec, 2020
              </Text>
              <LineChart
                h={200}
                data={linedata}
                dataKey="name"
                withRightYAxis
                yAxisLabel=""
                rightYAxisLabel=""
                curveType="linear"
                series={[
                  { name: "uv", color: "#E6E8EC" },
                  { name: "pv", color: "#5A6ACF" },
                ]}
              />

              <Flex gap={20}>
                <IconPointFilled color="#5A6ACF" /> <Text>Last 6 days</Text>
                <IconPointFilled color="#E6E8EC" /> <Text>Last Week</Text>
              </Flex>
            </Grid.Col>
          </Grid>
        </Box>
      </AppShell.Main>
    </AppShell>

    // The other part
    // <Box h={"100vh"}>
    //   <Text size="xl" fw={700}>
    //     DashBoard
    //   </Text>
    //   <Divider my="md" orientation="vertical" style={{ color: "red" }} />
    //   <Box>
    //     <Grid gutter={{ base: 5, xs: "md", md: "xl", xl: 50 }}>
    //       <Divider my="md" orientation="horizontal" style={{ color: "red" }} />
    //       <Grid.Col
    //         span={7}
    //         h={519}
    //         w={819}
    //         // style={{ border: "1px solid #C8CBD9" }}
    //       >
    //         <Flex justify="space-between">
    //           <Text>Revenue</Text>
    //           <Button style={{ color: "#5A6ACF", backgroundColor: "#DDE4F0" }}>
    //             View Report
    //           </Button>
    //         </Flex>
    //         <Text size="xl" fw={700}>
    //           IDR 7.852.000
    //         </Text>
    //         <Text size="sm" color="dimmed">
    //           <Text span color="#149D52">
    //             <IconArrowUp /> 2.1%{" "}
    //           </Text>
    //           vs last week
    //         </Text>
    //         <Text color="dimmed" p={7}>
    //           Sales from 1-12 Dec, 2020
    //         </Text>
    //         <Box>
    //           {" "}
    //           <BarChart
    //             h={300}
    //             data={data}
    //             dataKey="month"
    //             series={[
    //               { name: "Smartphones", color: "#5A6ACF" },
    //               { name: "Laptops", color: "#E6E8EC" },
    //             ]}
    //             tickLine="y"
    //             withYAxis={false}
    //           />
    //         </Box>
    //         <Flex gap={20} my={10}>
    //           <IconPointFilled color="#5A6ACF" /> <Text>Last 6 days</Text>
    //           <IconPointFilled color="#E6E8EC" /> <Text>Last Week</Text>
    //         </Flex>
    //       </Grid.Col>
    //       <Divider my="md" orientation="vertical" style={{ color: "red" }} />

    //       <Grid.Col
    //         span={4}
    //         h={100}
    //         // style={{ border: "1px solid #C8CBD9" }}
    //       >
    //         <Flex justify="space-between">
    //           <Text>Order Time</Text>
    //           <Button color="#5A6ACF">View Report</Button>
    //         </Flex>
    //         <Text color="dimmed" p={7}>
    //           From 1-6 Dec, 2020
    //         </Text>
    //         <Box
    //           style={{
    //             // border: "1px solid #C8CBD9",
    //             marginLeft: 90,
    //             marginTop: 50,
    //           }}
    //         >
    //           <DonutChart data={data1} withTooltip={false} />
    //         </Box>
    //         <Flex gap={20} my={80}>
    //           <IconPointFilled color="#5A6ACF" />{" "}
    //           <Text h={20}>
    //             Afternoon <Text c={"dimmed"}>40%</Text>
    //           </Text>
    //           <IconPointFilled color="#8593ED" />{" "}
    //           <Text h={20}>
    //             Evening <Text c={"dimmed"}>32%</Text>
    //           </Text>
    //           <IconPointFilled color="#E6E8EC" />{" "}
    //           <Text h={20}>
    //             Morning <Text c={"dimmed"}>28%</Text>
    //           </Text>
    //         </Flex>
    //       </Grid.Col>
    //       <Divider my="md" orientation="horizontal" style={{ color: "red" }} />

    //       <Grid.Col span={6} h={700} style={{ border: "1px solid #C8CBD9" }}>
    //         <Text>Your Rating</Text>
    //         <Text color="dimmed" py={10}>
    //           Lorem ipsum dolor sit amet, consectetur
    //         </Text>
    //       </Grid.Col>
    //       {/*  */}
    //       <Grid.Col span={3} h={700} style={{ border: "1px solid #C8CBD9" }}>
    //         <Text>Most Ordered Food</Text>

    //         <Text color="dimmed" p={7}>
    //           Adipiscing elit, sed do eiusmod tempor
    //         </Text>
    //         <Flex justify="space-between">
    //           <Text>Fresh Salad Bowl</Text>
    //           <Text color="#273240">IDR 45.000</Text>
    //         </Flex>
    //         <Divider my="md" />
    //         <Flex justify="space-between">
    //           <Text>Chicken Noodles</Text>
    //           <Text color="#273240">IDR 75.000</Text>
    //         </Flex>
    //         <Divider my="md" />
    //         <Flex justify="space-between">
    //           <Text>Smoothie Fruits</Text>
    //           <Text color="#273240">IDR 45.000</Text>
    //         </Flex>
    //         <Divider my="md" />
    //         <Flex justify="space-between">
    //           <Text>Hot Chicken Wings</Text>
    //           <Text color="#273240">IDR 45.000</Text>
    //         </Flex>
    //         <Divider my="md" />
    //       </Grid.Col>
    //       {/*  */}
    //       <Grid.Col span={3} h={700} style={{ border: "1px solid #C8CBD9" }}>
    //         <Flex justify="space-between">
    //           <Text>Order Time</Text>
    //           <Button color="#5A6ACF">View Report</Button>
    //         </Flex>
    //         <Text size="xl" fw={700}>
    //           2.568
    //         </Text>
    //         <Text size="sm" color="dimmed">
    //           <Text span color="#F2383A">
    //             <IconArrowDown /> 2.1%{" "}
    //           </Text>
    //           vs last week
    //         </Text>
    //         <Text color="dimmed" p={7}>
    //           Sales from 1-6 Dec, 2020
    //         </Text>
    //         <LineChart
    //           h={200}
    //           data={linedata}
    //           dataKey="name"
    //           withRightYAxis
    //           yAxisLabel=""
    //           rightYAxisLabel=""
    //           curveType="linear"
    //           series={[
    //             { name: "uv", color: "#E6E8EC" },
    //             { name: "pv", color: "#5A6ACF" },
    //           ]}
    //         />

    //         <Flex gap={20}>
    //           <IconPointFilled color="#5A6ACF" /> <Text>Last 6 days</Text>
    //           <IconPointFilled color="#E6E8EC" /> <Text>Last Week</Text>
    //         </Flex>
    //       </Grid.Col>
    //     </Grid>
    //   </Box>
    // </Box>
  );
}
