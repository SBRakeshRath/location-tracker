"use client";

import { useEffect } from "react";
import { nameLocation, receiveIP } from "./action";
import { Quantum, Wobble } from "ldrs/react";
import "ldrs/react/Quantum.css";

export default function Home() {
  useEffect(() => {
    // Your server action logic here
    // grab ip address

    (async () => {
      const response = await fetch("/api/initial-req", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await response.json();
      console.log(data);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const response = await fetch("https://api.ipify.org?format=json");
        const data = await response.json();
        console.log(data);
        // Call the server action with the IP address
        await receiveIP(data.ip);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  useEffect(() => {
    // track geo location

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          console.log("Latitude:", latitude);
          console.log("Longitude:", longitude);
          await nameLocation({ latitude, longitude });
        },
        (error) => {
          console.error("Error getting geolocation:", error);
        },
        {
          enableHighAccuracy: true,
          maximumAge: 0,
        }
      );
    } else {
      console.log("Geolocation is not supported by this browser.");
    }
  });

  return (
    <main>
      <Quantum size="45" speed="1.75" color="black" />
    </main>
  );
}
