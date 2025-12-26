import { definePlugin, callable } from "@decky/api";
import { PanelSection, PanelSectionRow, Field, SliderField } from "@decky/ui";
import { useState, useEffect } from "react";
import { FaClock } from "react-icons/fa";

// TODO: Define callable methods to communicate with Python backend
const getTimePlayed = callable<[], number>("get_time_played");
const getLimit = callable<[], number>("get_limit");
const setLimit = callable<[minutes: number], void>("set_limit");

const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
};

function Content() {
    const [timePlayed, setTimePlayed] = useState<number>(0);
    const [dailyLimit, setDailyLimit] = useState<number>(120);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const time = await getTimePlayed();
                setTimePlayed(time);

                const limit = await getLimit();
                setDailyLimit(limit);
            } catch (e) {
                console.error("Decktator fetch error:", e);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleLimitChange = async (val: number) => {
        setDailyLimit(val);
        await setLimit(val);
    };

    return (
        <PanelSection title="Decktator">
            <PanelSectionRow>
                <Field label="Time Played Today">
                    {formatTime(timePlayed)}
                </Field>
            </PanelSectionRow>

            <PanelSectionRow>
                <SliderField
                    label="Daily Limit (Minutes)"
                    value={dailyLimit}
                    step={5}
                    min={5}
                    max={600}
                    showValue={true}
                    onChange={handleLimitChange}
                />
            </PanelSectionRow>

            <PanelSectionRow>
                <Field label="Remaining">
                    {formatTime(Math.max(0, (dailyLimit * 60) - timePlayed))}
                </Field>
            </PanelSectionRow>
        </PanelSection>
    );
}

export default definePlugin(() => ({
    name: "Decktator",
    titleView: <div>Decktator</div>,
    content: <Content />,
    icon: <FaClock />,
    onDismount() {},
}));
