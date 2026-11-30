import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { DEFAULT_AGENT_TYPES, type BannerAgentType } from "../../helper/bannerHelper";
import "./iclouds-banner.css";

const STEPS = [
    {
        title: "Connect",
        description: "Open IClouds AI Builder on Windows and scan its QR code with the mobile app.",
    },
    {
        title: "Projects",
        description: "Pick a starter such as WordPress, SEO, Node + MySQL or Laravel + MySQL.",
    },
    {
        title: "Services",
        description: "Open any of your services from the list and tap Edit to manage it.",
    },
    {
        title: "Workspace",
        description: "Ask the agent to plan, write, search, organise or build. It works on your computer.",
    },
    {
        title: "Preview",
        description: "See results live on your phone, including web previews from your computer.",
    },
];

const STEP_COUNT = 5;
const STEP_DURATION = 3800;
const RING_RADIUS = 40;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const RING_GAP = 0.13;
const ASSET_BASE = `${import.meta.env.BASE_URL}iclouds-banner/`;
const ANDROID_APP_URL =
    "https://drive.google.com/file/d/1wAykJnqJJTb08LdhFyJjDCHixfk0XgFP/view?usp=sharing";
const WINDOWS_APP_URL =
    "https://drive.google.com/file/d/1TSjKYuTNWRa8ojdhVzPioQVPbJ05B9JF/view?usp=sharing";

export default function ICloudsBannerHero({ agentTypes }: { agentTypes: BannerAgentType[] }) {
    const types = agentTypes.length > 0 ? agentTypes : DEFAULT_AGENT_TYPES;
    const typeCount = types.length;
    const [step, setStep] = useState(0);
    const [displayIndex, setDisplayIndex] = useState(0);
    const [cycle, setCycle] = useState(0);
    const stepRef = useRef(0);
    const intervalRef = useRef<number | null>(null);
    const timersRef = useRef<number[]>([]);

    const goToStep = useCallback(
        (nextStep: number) => {
            timersRef.current.forEach(window.clearTimeout);
            timersRef.current = [];

            const normalized = ((nextStep % STEP_COUNT) + STEP_COUNT) % STEP_COUNT;
            stepRef.current = normalized;
            setStep(normalized);
            setCycle((value) => value + 1);

            const start = Math.floor((normalized * typeCount) / STEP_COUNT);
            const end = Math.min(typeCount - 1, Math.floor(((normalized + 1) * typeCount) / STEP_COUNT) - 1);
            const count = Math.max(1, end - start + 1);
            setDisplayIndex(Math.min(start, typeCount - 1));

            for (let index = 1; index < count; index += 1) {
                timersRef.current.push(
                    window.setTimeout(
                        () => setDisplayIndex(Math.min(start + index, typeCount - 1)),
                        (index * STEP_DURATION) / count,
                    ),
                );
            }
        },
        [typeCount],
    );

    const startLoop = useCallback(() => {
        if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
        intervalRef.current = window.setInterval(() => goToStep(stepRef.current + 1), STEP_DURATION);
    }, [goToStep]);

    useEffect(() => {
        startLoop();

        return () => {
            if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
            timersRef.current.forEach(window.clearTimeout);
        };
    }, [startLoop]);

    const selectStep = useCallback(
        (index: number) => {
            goToStep(index);
            startLoop();
        },
        [goToStep, startLoop],
    );

    const ringSegments = useMemo(() => {
        const segmentAngle = (2 * Math.PI) / typeCount;

        return Array.from({ length: typeCount }, (_, index) => {
            const startAngle = index * segmentAngle + RING_GAP / 2;
            const endAngle = (index + 1) * segmentAngle - RING_GAP / 2;
            const startX = (50 + RING_RADIUS * Math.cos(startAngle)).toFixed(2);
            const startY = (50 + RING_RADIUS * Math.sin(startAngle)).toFixed(2);
            const endX = (50 + RING_RADIUS * Math.cos(endAngle)).toFixed(2);
            const endY = (50 + RING_RADIUS * Math.sin(endAngle)).toFixed(2);
            const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

            return (
                <path
                    key={index}
                    className="ib-sg"
                    d={`M${startX} ${startY}A${RING_RADIUS} ${RING_RADIUS} 0 ${largeArc} 1 ${endX} ${endY}`}
                    onClick={() => selectStep(Math.floor((index * STEP_COUNT) / typeCount))}
                />
            );
        });
    }, [selectStep, typeCount]);

    const activeAgent = types[Math.min(displayIndex, typeCount - 1)];

    return (
        <section className="iclouds-banner-hero" aria-label="IClouds AI Builder Windows to Android connection">
            <div className="iclouds-banner-main">
                <div className="iclouds-banner-header">
                    <h1>
                        Every AI service <span>on your PC, in your pocket.</span>
                    </h1>
                    <p>
                        IClouds AI Builder runs on your Windows computer with a full set of AI services. Connect your Android
                        phone once and use them from anywhere.
                    </p>
                    <div className="ib-downloads">
                        <a
                            className="ib-download ib-download-secondary"
                            href={WINDOWS_APP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="ib-download-icon">
                                <Monitor />
                            </span>
                            Download Windows App
                        </a>
                        <a
                            className="ib-download ib-download-primary"
                            href={ANDROID_APP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span className="ib-download-icon">
                                <Smartphone />
                            </span>
                            Download Android App
                        </a>
                    </div>
                </div>

                <div className="ib-stage" aria-label="How IClouds connects a Windows PC to an Android phone">
                    <div className="ib-win">
                        <div className="ib-tb">
                            <svg viewBox="0 0 24 24" fill="none" stroke="var(--ib-a)" strokeWidth={2} strokeLinecap="round">
                                <path d="M7 18a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 .5 9H7z" />
                            </svg>
                            <span className="ib-t">IClouds AI Builder</span>
                            <span className="ib-ctl">
                                <i>&#8211;</i>
                                <i>&#9633;</i>
                                <i>&#10005;</i>
                            </span>
                        </div>
                        <div className="ib-body">
                            <nav className="ib-side">
                                <div>Projects</div>
                                <div>Services</div>
                                <div className="ib-on">Connect phone</div>
                                <div>Settings</div>
                            </nav>
                            <div className="ib-desktop-view">
                                <img src={`${ASSET_BASE}1-connect.jpg`} alt="Connect phone QR code in the IClouds desktop app" />
                                <span className="ib-sweep" />
                            </div>
                        </div>
                    </div>

                    <div className={`ib-beam ${step > 0 ? "ib-ok" : ""}`}>
                        <div className="ib-hub">
                            <svg viewBox="0 0 100 100" aria-hidden="true">
                                {ringSegments}
                                <circle
                                    className="ib-progress"
                                    cx={50}
                                    cy={50}
                                    r={RING_RADIUS}
                                    fill="none"
                                    stroke="var(--ib-c)"
                                    strokeWidth={7}
                                    strokeDasharray={RING_CIRCUMFERENCE}
                                    strokeDashoffset={RING_CIRCUMFERENCE * (1 - (step + 1) / STEP_COUNT)}
                                />
                            </svg>
                            <b>{String(displayIndex + 1).padStart(2, "0")}</b>
                        </div>
                    </div>

                    <div className="ib-phone">
                        <span className="ib-hole" />
                        <div className="ib-screen">
                            <div className="ib-track" style={{ transform: `translateX(-${step * 20}%)` }}>
                                <div className="ib-slide ib-scan">
                                    <div className="ib-viewfinder">
                                        <b />
                                        <i />
                                    </div>
                                    <strong>Scan QR code</strong>
                                    <p>Point your camera at the code on your computer</p>
                                </div>
                                <div className="ib-slide">
                                    <img src={`${ASSET_BASE}2-projects.jpeg`} alt="Projects screen" />
                                </div>
                                <div className="ib-slide">
                                    <img src={`${ASSET_BASE}3-services.jpeg`} alt="Services screen" />
                                </div>
                                <div className="ib-slide">
                                    <img src={`${ASSET_BASE}4-workspace.jpeg`} alt="Workspace screen" />
                                </div>
                                <div className="ib-slide">
                                    <img src={`${ASSET_BASE}5-preview.jpeg`} alt="Preview screen" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="ib-now">
                    <small>One tap. Every AI service on your PC.</small>
                    <div key={displayIndex} className="ib-now-dynamic" aria-live="polite">
                        <strong>{activeAgent?.name}</strong>
                        <span>{activeAgent?.description}</span>
                    </div>
                </div>

                <ol className="ib-rail">
                    {STEPS.map((item, index) => (
                        <li
                            key={item.title}
                            className={`ib-st ${step === index ? "ib-on" : ""}`}
                            tabIndex={0}
                            onClick={() => selectStep(index)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault();
                                    selectStep(index);
                                }
                            }}
                        >
                            <span className="ib-n">{index + 1}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <i className="ib-bar" key={cycle} />
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
