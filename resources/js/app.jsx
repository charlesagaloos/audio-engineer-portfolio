import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

const RedirectIcon = () => <span className="redirect-icon" aria-hidden="true">↗</span>;
const PlayIcon = ({ paused = false }) => <span className={paused ? 'play-icon is-paused' : 'play-icon'} aria-hidden="true" />;

const projects = [
    { title: 'Play No Games', artist: 'Ant$', type: 'Mixed + mastered', genre: '100K+ streams', image: '/images/optimized/projects/play-no-games.jpg', audioSrc: '/media/releases/play-no-games.mp3', spotifyUrl: 'https://open.spotify.com/track/4LKMwbD4qi6dawvR5Ez6Ee', color: 'pink', note: 'The client release that crossed 100K Spotify streams. Built around a clear vocal, controlled low end, and a master that translates.' },
    { title: 'Dapit-Hapon', artist: 'Ant$', type: 'Mixed + mastered', genre: 'Digital release', image: '/images/optimized/projects/dapit-hapon.jpg', audioSrc: '/media/releases/dapit-hapon.mp3', spotifyUrl: 'https://open.spotify.com/track/1xNmzASp4818Xf7nsrGna8', color: 'blue', note: 'A detailed, atmospheric record shaped for vocal presence, separation, and a wide but focused image.' },
    { title: 'Glazing', artist: 'Ant$', type: 'Mixed + mastered', genre: 'Digital release', image: '/images/optimized/projects/glazing.jpg', audioSrc: '/media/releases/glazing.wav', spotifyUrl: 'https://open.spotify.com/track/3soyY1qy7nNJMY8J5T3Nug', color: 'lime', note: 'A polished final mix and master designed to keep its texture, movement, and impact across playback systems.' },
];

const originalProjects = [
    { title: 'Tease Me', artist: 'JOH', type: 'Mixed + mastered', image: '/images/optimized/tease-me.jpg', audioSrc: '/media/releases/tease-me.wav', spotifyUrl: 'https://open.spotify.com/track/14xT0aVii8gxV0m7C5Cvqf' },
    { title: 'It’s Alright', artist: 'JOH', type: 'Mixed + mastered', image: '/images/optimized/its-alright.jpg', audioSrc: '/media/releases/its-alright.wav', spotifyUrl: 'https://open.spotify.com/track/6bObRuMqgfS61pOgV5ygz9' },
    { title: 'Moonlight', artist: 'Banjooo ft. Ant$', type: 'Mixed + mastered', image: '/images/optimized/moonlight.jpg', audioSrc: '/media/releases/moonlight.mp3', spotifyUrl: 'https://open.spotify.com/track/3TVA0fcWiDkZU4URPjvXX6' },
    { title: 'LYL', artist: 'Banjooo ft. Ant$', type: 'Mixed + mastered', image: '/images/optimized/lyl.jpg', audioSrc: '/media/releases/lyl.mp3', spotifyUrl: 'https://open.spotify.com/track/5O6kOqFEHAEzqWP2jUKftz' },
];

const pluginGroups = [
    ['Waves', 'Vocal Rider', 'NS1', 'SSL Channel', 'SSL Comp', 'RCompressor', 'CLA-76', 'CLA-2A', 'NLS Channel', 'DeEsser', 'S1 Imager'],
    ['Tone & dynamics', 'FabFilter Pro-Q 3', 'SSL Native X-Comp v6', 'Kush Clariphonic DSP MKII', 'Arturia Chorus DIMENSION-D', 'ValhallaVintageVerb', 'Wavesfactory Trackspacer 2.5'],
    ['Mastering & delivery', 'iZotope Ozone 10', 'Youlean Loudness Meter', 'Antares Auto-Tune EFX'],
];

const services = [
    ['01', 'Mixing', 'A focused, musical mix that gives every part room to speak while keeping the emotion intact.'],
    ['02', 'Mastering', 'A final master with clean translation, controlled dynamics, and the impact your release deserves.'],
    ['03', 'Mixed + mastered', 'An end-to-end finish for artists who want one set of ears guiding the record from balance to delivery.'],
];

const processSteps = [
    ['01', 'Send the song', 'Share your rough mix, stems, references, and a note about what you want the record to feel like.'],
    ['02', 'First pass', 'I build the mix around the emotional center, then shape the details so it translates across playback systems.'],
    ['03', 'Feedback round', 'You receive a review-ready version and we refine the record with clear, focused feedback.'],
    ['04', 'Final delivery', 'You get release-ready WAV files, instrumental or clean versions when needed, and a master built for streaming.'],
];

const faqs = [
    ['What do you need from me?', 'A rough mix, stems or multitracks, a reference track, and a short note about what you want improved.'],
    ['How long does a project take?', 'Turnaround depends on the song and the schedule. Send an inquiry with your deadline and I’ll confirm availability.'],
    ['How many revisions are included?', 'Every project includes a focused feedback round so we can make the final decisions together.'],
    ['How do I get a quote?', 'Use the contact form with your song details, timeline, and the service you need. I’ll reply with next steps.'],
];

const beforeAfterTracks = [
    { title: 'Play No Games', artist: 'Ant$ · raw vocal / mixed vocal', note: 'Compare the raw vocal with the finished Play No Games vocal mix.', rawSrc: '/media/audio/png-raw.mp3', mixedSrc: '/media/audio/png-mixed.mp3' },
    { title: 'Glazing', artist: 'Ant$ · raw vocal / mixed vocal', note: 'Compare the raw vocal with the finished Glazing vocal mix.', rawSrc: '/media/audio/glazing-raw.mp3', mixedSrc: '/media/audio/glazing-mixed.mp3' },
];

const spotifyArtistUrl = 'https://open.spotify.com/artist/0j0jxwx6kUMY2G8CkKnRBV?si=InOtqvZoSSOdq6BOsqwf-w';
const galleryImages = [
    { image: '/images/joh-pic.jpg', title: 'The artist side', label: 'JOH / Charles Agaloos', detail: 'Making music keeps the mix personal' },
    { image: '/media/gallery/studio-session.jpg', title: 'Studio session', label: 'Behind the mix', detail: 'Working with artists in the room' },
    { image: '/media/gallery/optimized/joh-wrapped-2026.jpg', title: 'JOH Wrapped', label: 'Artist milestone', detail: '4.8K listeners · 9.3K streams' },
    { image: '/media/gallery/optimized/artist-portrait.jpg', title: 'Artist portrait', label: 'Artist world', detail: 'A release story beyond the speakers' },
    { image: '/media/gallery/optimized/artist-duo.jpg', title: 'Artist collaboration', label: 'Artist world', detail: 'People behind the records' },
    { image: '/media/gallery/live-performance.jpg', title: 'Live performance', label: 'Artist world', detail: 'Music in front of an audience' },
];
const galleryVideos = [
    { video: '/media/gallery/live-01.mp4', title: 'Mixing session 01', detail: 'Mixing in progress' },
    { video: '/media/gallery/live-02.mp4', title: 'Mixing session 02', detail: 'Mixing in progress' },
    { video: '/media/gallery/live-03.mp4', title: 'Mixing session 03', detail: 'Mixing in progress' },
    { video: '/media/gallery/live-04.mp4', title: 'Mixing session 04', detail: 'Mixing in progress' },
    { video: '/media/gallery/live-05.mp4', title: 'Mixing session 05', detail: 'Mixing in progress' },
    { video: '/media/gallery/live-06.mp4', title: 'Mixing session 06', detail: 'Listening and mixing' },
    { video: '/media/gallery/live-07.mp4', title: 'Mixing session 07', detail: 'Listening and mixing' },
    { video: '/media/gallery/live-08.mp4', title: 'Mixing session 08', detail: 'Mixing in progress' },
    { video: '/media/gallery/lagabog-cover.mp4', title: 'Cover song', detail: 'Cover song' },
];
const clientYoutubeUrl = 'https://www.youtube.com/@zarckaroo5928/featured';

function SiteNav() {
    const [menuOpen, setMenuOpen] = useState(false);
    const homePath = window.location.pathname === '/' ? '' : '/';
    const links = [
        ['Services', `${homePath}#services`],
        ['Client work', `${homePath}#work`],
        ['Gallery', '/gallery'],
        ['Originals', `${homePath}#originals`],
        ['Process', `${homePath}#process`],
        ['Contact', `${homePath}#contact`],
    ];

    const closeMenu = () => setMenuOpen(false);

    return <header className="nav wrap site-nav"><a className="wordmark" href={homePath || '#top'} onClick={closeMenu}><img className="wordmark-logo" src="/images/joh-logo.png" alt="JOH logo" /> <span>Charles Agaloos</span></a><button aria-controls="site-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} className={menuOpen ? 'menu-toggle is-open' : 'menu-toggle'} onClick={() => setMenuOpen(open => !open)} type="button"><i></i><i></i><i></i></button><nav className={menuOpen ? 'site-nav-links is-open' : 'site-nav-links'} id="site-navigation">{links.map(([label, href]) => <a href={href} key={label} onClick={closeMenu}>{label}</a>)}<a className="nav-cta" href={`${homePath}#contact`} onClick={closeMenu}>Start a project <RedirectIcon /></a></nav></header>;
}

function ClientWorkPage() {
    return <div className="site-shell client-page">
        <SiteNav />
        <main>
            <section className="client-page-hero wrap"><div><p className="eyebrow">Client work · mixing + mastering</p><h1>Records I helped<br /><em>bring to life.</em></h1><p className="client-page-intro">A focused archive of releases I mixed and mastered for artists. No beat production — just detailed, release-ready audio work.</p><div className="client-page-actions"><a className="button button-dark" href={clientYoutubeUrl} target="_blank" rel="noreferrer">Watch the client channel <RedirectIcon /></a><a className="button button-ghost" href="/#contact">Work with Charles</a></div></div><div className="client-page-stamp"><strong>100K+</strong><span>Spotify streams</span><small>Play No Games · Ant$</small></div></section>
            <section id="client-releases" className="client-releases wrap"><div className="section-heading"><div><p className="eyebrow">Selected client releases</p><h2>Ant$<br /><em>projects.</em></h2></div><p className="section-note">Mixed + mastered credits<br />for independent releases.</p></div><div className="client-release-grid">{projects.map((project, index) => <article className="client-release-card" key={project.title}><div className="client-release-art"><img src={project.image} alt={`${project.title} cover art`} /><span>0{index + 1}</span><a aria-label={`Listen to ${project.title} on Spotify`} className="play-button" href={project.spotifyUrl} target="_blank" rel="noreferrer">▶</a></div><div className="client-release-meta"><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{project.artist}</p><p className="client-release-note">{project.note}</p><a className="project-link" href={project.spotifyUrl} target="_blank" rel="noreferrer">Listen on Spotify <RedirectIcon /></a></div></article>)}</div></section>
            <section className="client-channel"><div className="wrap client-channel-inner"><div><p className="eyebrow">More from the artist</p><h2>Watch the<br /><em>client channel.</em></h2><p>Explore more of the artist’s releases, visuals, and music on YouTube.</p></div><a className="channel-button" href={clientYoutubeUrl} target="_blank" rel="noreferrer">Visit Zarckaroo on YouTube <RedirectIcon /></a></div></section>
        </main>
        <footer className="footer wrap"><span>© {new Date().getFullYear()} Charles Agaloos</span><span>Mixing + mastering only.</span><a href="/">Back to portfolio <RedirectIcon /></a></footer>
    </div>;
}

function GalleryPage() {
    useEffect(() => {
        const videos = Array.from(document.querySelectorAll('.gallery-video-card video'));
        const handleFullscreen = event => {
            const video = event.currentTarget;
            const isFullscreen = document.fullscreenElement === video || video.webkitDisplayingFullscreen;
            if (isFullscreen) {
                video.style.setProperty('background', '#000');
                video.style.setProperty('height', '100vh');
                video.style.setProperty('max-height', '100vh');
                video.style.setProperty('max-width', '100vw');
                video.style.setProperty('object-fit', 'contain');
                video.style.setProperty('width', '100vw');
            } else {
                ['background', 'height', 'max-height', 'max-width', 'object-fit', 'width'].forEach(property => video.style.removeProperty(property));
            }
        };
        videos.forEach(video => {
            video.addEventListener('fullscreenchange', handleFullscreen);
            video.addEventListener('webkitbeginfullscreen', handleFullscreen);
            video.addEventListener('webkitendfullscreen', handleFullscreen);
        });
        return () => videos.forEach(video => {
            video.removeEventListener('fullscreenchange', handleFullscreen);
            video.removeEventListener('webkitbeginfullscreen', handleFullscreen);
            video.removeEventListener('webkitendfullscreen', handleFullscreen);
        });
    }, []);

    return <div className="site-shell gallery-page">
        <SiteNav />
        <main>
            <section className="gallery-hero wrap"><p className="eyebrow">Visual archive · mixing + music</p><h1>Inside the<br /><em>sound.</em></h1><p>Artist identity, studio sessions, live moments, and release stories connected to the records I mix and master.</p><div className="gallery-hero-meta"><span>06 images · 9 videos</span><span>Mixing · mastering · music</span></div></section>
            <section id="gallery-grid" className="gallery-grid-section wrap"><div className="gallery-grid">{galleryImages.map((item, index) => <figure className={`gallery-item ${index < 8 ? `gallery-item-${index + 1}` : 'gallery-item-extra'}`} key={item.title}><div className="gallery-image"><img src={item.image} alt={item.title} loading={index > 2 ? 'lazy' : 'eager'} /></div><figcaption><div><p className="eyebrow">{item.label}</p><h2>{item.title}</h2></div><span>{item.detail}</span></figcaption></figure>)}</div></section>
            <section className="gallery-video-section"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Moving moments</p><h2>Music in<br /><em>motion.</em></h2></div><p className="section-note">Live clips and artist moments<br />from the wider music world.</p></div><div className="gallery-video-grid">{galleryVideos.map(item => <figure className="gallery-video-card" key={item.video}><video controls muted loop preload="metadata" src={item.video}></video><figcaption><strong>{item.title}</strong><span>{item.detail}</span></figcaption></figure>)}</div></div></section>
            <section className="gallery-note"><div className="wrap gallery-note-inner"><div><p className="eyebrow">More to come</p><h2>From the session<br /><em>to the release.</em></h2></div><p>As new behind-the-scenes images, studio moments, and mixing work become available, this gallery will keep growing.</p></div></section>
        </main>
        <footer className="footer wrap"><span>© {new Date().getFullYear()} Charles Agaloos</span><span>Mixing + mastering only.</span><a href="/">Back to portfolio ↗</a></footer>
    </div>;
}

function App() {
    if (window.location.pathname === '/gallery') {
        return <GalleryPage />;
    }

    const [topic, setTopic] = useState('New project');
    const [activeRelease, setActiveRelease] = useState(null);
    const [activeBeforeAfter, setActiveBeforeAfter] = useState(0);
    const [mixMode, setMixMode] = useState('raw');
    const [isBeforeAfterPlaying, setIsBeforeAfterPlaying] = useState(false);
    const [beforeAfterPosition, setBeforeAfterPosition] = useState(0);
    const [beforeAfterDuration, setBeforeAfterDuration] = useState(0);
    const [audioSources, setAudioSources] = useState({ raw: beforeAfterTracks[0].rawSrc, mixed: beforeAfterTracks[0].mixedSrc });
    const [waveformHeights, setWaveformHeights] = useState([]);
    const rawAudioRef = useRef(null);
    const mixedAudioRef = useRef(null);
    const crossfadeFrame = useRef(null);
    const mixModeRef = useRef('raw');
    const crossfadeActiveRef = useRef(false);
    const transitionIdRef = useRef(0);
    const releaseAudioRef = useRef(null);

    const toggleReleaseAudio = project => {
        if (!project.audioSrc) return;
        if (!releaseAudioRef.current) releaseAudioRef.current = new Audio();
        const audio = releaseAudioRef.current;
        const isSameRelease = audio.dataset.release === project.title;
        if (isSameRelease && !audio.paused) {
            audio.pause();
            setActiveRelease(null);
            return;
        }
        if (!isSameRelease) {
            audio.pause();
            audio.src = project.audioSrc;
            audio.dataset.release = project.title;
            audio.load();
        }
        setActiveRelease(project.title);
        audio.play().catch(() => setActiveRelease(null));
        audio.onended = () => setActiveRelease(null);
    };

    useEffect(() => {
        const audio = releaseAudioRef.current;
        return () => audio?.pause();
    }, []);

    useEffect(() => {
        const projectsByTitle = new Map([...projects, ...originalProjects].map(project => [project.title, project]));
        const buttons = Array.from(document.querySelectorAll('.project-grid .play-button, .original-grid .play-button'));
        const handlers = buttons.map(button => {
            const article = button.closest('article');
            const title = article?.querySelector('h3')?.textContent?.trim();
            const project = projectsByTitle.get(title);
            const handleClick = event => {
                event.preventDefault();
                if (project) toggleReleaseAudio(project);
            };
            button.classList.toggle('is-playing', activeRelease === title);
            button.addEventListener('click', handleClick);
            return [button, handleClick];
        });
        return () => handlers.forEach(([button, handleClick]) => button.removeEventListener('click', handleClick));
    }, [activeRelease]);
    const pendingAudioPositions = useRef({ raw: null, mixed: null });

    useEffect(() => () => cancelAnimationFrame(crossfadeFrame.current), []);
    useEffect(() => {
        if (rawAudioRef.current) rawAudioRef.current.volume = 1;
        if (mixedAudioRef.current) mixedAudioRef.current.volume = 0;
        mixModeRef.current = 'raw';
    }, [activeBeforeAfter]);

    useEffect(() => {
        let objectUrls = [];
        let cancelled = false;
        let waveformAudioContext;
        const track = beforeAfterTracks[activeBeforeAfter];

        setWaveformHeights([]);
        const preloadTimer = window.setTimeout(() => Promise.all([track.rawSrc, track.mixedSrc].map(async source => {
            const response = await fetch(source);
            const blob = await response.blob();
            const objectUrl = URL.createObjectURL(blob);
            objectUrls.push(objectUrl);
            let heights = null;
            if (source === track.rawSrc) {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (AudioContextClass) {
                    waveformAudioContext = new AudioContextClass();
                    const decoded = await waveformAudioContext.decodeAudioData(await blob.arrayBuffer());
                    const samples = decoded.getChannelData(0);
                    const bars = 48;
                    const chunkSize = Math.max(1, Math.floor(samples.length / bars));
                    const peaks = Array.from({ length: bars }, (_, index) => {
                        let peak = 0;
                        const start = index * chunkSize;
                        const end = Math.min(samples.length, start + chunkSize);
                        for (let sampleIndex = start; sampleIndex < end; sampleIndex += 1) {
                            peak = Math.max(peak, Math.abs(samples[sampleIndex]));
                        }
                        return peak;
                    });
                    const maxPeak = Math.max(...peaks, 0.01);
                    heights = peaks.map(peak => `${Math.max(12, Math.round((peak / maxPeak) * 100))}%`);
                }
            }
            return { objectUrl, heights };
        })).then(([raw, mixed]) => {
            if (!cancelled) {
                setAudioSources({ raw: raw.objectUrl, mixed: mixed.objectUrl });
                setWaveformHeights(raw.heights || []);
                window.setTimeout(() => {
                    if (cancelled) return;
                    if (rawAudioRef.current) {
                        rawAudioRef.current.src = raw.objectUrl;
                        rawAudioRef.current.load();
                    }
                    if (mixedAudioRef.current) {
                        mixedAudioRef.current.src = mixed.objectUrl;
                        mixedAudioRef.current.load();
                    }
                }, 0);
            }
        }).catch(() => {
            if (!cancelled) setAudioSources({ raw: track.rawSrc, mixed: track.mixedSrc });
        }), 650);

        return () => {
            cancelled = true;
            window.clearTimeout(preloadTimer);
            waveformAudioContext?.close();
            objectUrls.forEach(objectUrl => URL.revokeObjectURL(objectUrl));
        };
    }, [activeBeforeAfter]);

    useEffect(() => {
        if (rawAudioRef.current && audioSources.raw.startsWith('blob:')) {
            rawAudioRef.current.src = audioSources.raw;
            rawAudioRef.current.load();
        }
        if (mixedAudioRef.current && audioSources.mixed.startsWith('blob:')) {
            mixedAudioRef.current.src = audioSources.mixed;
            mixedAudioRef.current.load();
        }
    }, [audioSources]);

    useEffect(() => {
        const waveform = document.querySelector('#before-after .fake-waveform');
        if (!waveform) return;
        let canvas = waveform.querySelector('canvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.setAttribute('aria-hidden', 'true');
            waveform.appendChild(canvas);
        }
        const width = Math.max(1, waveform.clientWidth);
        const height = Math.max(1, waveform.clientHeight);
        const scale = window.devicePixelRatio || 1;
        canvas.width = width * scale;
        canvas.height = height * scale;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        const context = canvas.getContext('2d');
        context.scale(scale, scale);
        context.clearRect(0, 0, width, height);
        const bars = waveformHeights.length ? waveformHeights : Array.from({ length: 48 }, (_, index) => `${24 + ((index * 31) % 70)}%`);
        const progress = beforeAfterDuration ? beforeAfterPosition / beforeAfterDuration : 0;
        const gap = 2;
        const barWidth = Math.max(2, (width - ((bars.length - 1) * gap)) / bars.length);
        bars.forEach((value, index) => {
            const barHeight = (Number.parseFloat(value) / 100) * height;
            const x = index * (barWidth + gap);
            const y = (height - barHeight) / 2;
            context.fillStyle = index / bars.length <= progress ? '#b9ef56' : '#7668ca';
            context.beginPath();
            context.roundRect(x, y, barWidth, barHeight, 2);
            context.fill();
        });
        const seekFromWaveform = event => {
            if (!beforeAfterDuration) return;
            const bounds = waveform.getBoundingClientRect();
            const nextPosition = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)) * beforeAfterDuration;
            setBeforeAfterPosition(nextPosition);
            if (rawAudioRef.current) rawAudioRef.current.currentTime = nextPosition;
            if (mixedAudioRef.current) mixedAudioRef.current.currentTime = nextPosition;
        };
        waveform.addEventListener('click', seekFromWaveform);
        return () => waveform.removeEventListener('click', seekFromWaveform);
    }, [waveformHeights, beforeAfterPosition, beforeAfterDuration]);

    const getAudio = mode => mode === 'raw' ? rawAudioRef.current : mixedAudioRef.current;

    const alignPendingAudio = mode => {
        const audio = getAudio(mode);
        const position = pendingAudioPositions.current[mode];
        if (!audio || position === null || audio.readyState < 2) return;
        audio.currentTime = position;
        pendingAudioPositions.current[mode] = null;
    };

    const seekAudioTo = (audio, position) => new Promise(resolve => {
        if (!audio || !Number.isFinite(position)) {
            resolve();
            return;
        }
        let settled = false;
        const finish = () => {
            if (settled) return;
            settled = true;
            audio.removeEventListener('seeked', finish);
            resolve();
        };
        audio.addEventListener('seeked', finish, { once: true });
        audio.currentTime = position;
        window.setTimeout(finish, 500);
    });

    const crossfadeTo = nextMode => {
        const currentMode = mixModeRef.current;
        if (nextMode === currentMode) return;
        transitionIdRef.current += 1;
        cancelAnimationFrame(crossfadeFrame.current);
        crossfadeActiveRef.current = false;

        const currentAudio = getAudio(currentMode);
        const nextAudio = getAudio(nextMode);
        if (!currentAudio || !nextAudio) return;

        const handoffPosition = currentAudio.currentTime;
        const wasPlaying = !currentAudio.paused && !currentAudio.ended;

        // Only one player is allowed to own playback. Capture the playhead
        // first, then reset both gains before starting the requested version.
        rawAudioRef.current?.pause();
        mixedAudioRef.current?.pause();
        rawAudioRef.current && (rawAudioRef.current.volume = 0);
        mixedAudioRef.current && (mixedAudioRef.current.volume = 0);
        pendingAudioPositions.current[nextMode] = handoffPosition;
        nextAudio.currentTime = handoffPosition;
        nextAudio.volume = 1;
        mixModeRef.current = nextMode;
        setMixMode(nextMode);

        if (!wasPlaying) return;
        nextAudio.play().catch(() => {});
        setIsBeforeAfterPlaying(true);
    };

    const changeBeforeAfterTrack = index => {
        transitionIdRef.current += 1;
        cancelAnimationFrame(crossfadeFrame.current);
        crossfadeActiveRef.current = false;
        rawAudioRef.current?.pause();
        mixedAudioRef.current?.pause();
        if (rawAudioRef.current) rawAudioRef.current.currentTime = 0;
        if (mixedAudioRef.current) mixedAudioRef.current.currentTime = 0;
        if (rawAudioRef.current) rawAudioRef.current.volume = 1;
        if (mixedAudioRef.current) mixedAudioRef.current.volume = 0;
        setIsBeforeAfterPlaying(false);
        setBeforeAfterPosition(0);
        setBeforeAfterDuration(0);
        setActiveBeforeAfter(index);
        mixModeRef.current = 'raw';
        setMixMode('raw');
    };

    const syncAudioPosition = mode => {
        alignPendingAudio(mode);
        const activeMode = mixModeRef.current;
        const source = getAudio(activeMode);
        const other = getAudio(activeMode === 'raw' ? 'mixed' : 'raw');
        if (source && other && Math.abs(source.currentTime - other.currentTime) > 0.15) {
            other.currentTime = source.currentTime;
        }
    };

    const formatAudioTime = seconds => {
        if (!Number.isFinite(seconds)) return '00:00';
        const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
        const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0');
        return `${minutes}:${remainingSeconds}`;
    };

    const toggleBeforeAfterPlayback = async () => {
        const activeAudio = getAudio(mixModeRef.current);
        if (!activeAudio) return;

        if (isBeforeAfterPlaying) {
            rawAudioRef.current?.pause();
            mixedAudioRef.current?.pause();
            setIsBeforeAfterPlaying(false);
            return;
        }

        syncAudioPosition(mixModeRef.current);
        await activeAudio.play().catch(() => {});
        setIsBeforeAfterPlaying(true);
    };

    const scrubBeforeAfter = event => {
        const nextPosition = Number(event.target.value);
        setBeforeAfterPosition(nextPosition);
        if (rawAudioRef.current) rawAudioRef.current.currentTime = nextPosition;
        if (mixedAudioRef.current) mixedAudioRef.current.currentTime = nextPosition;
    };

    const updateBeforeAfterProgress = mode => {
        const audio = getAudio(mode);
        if (!audio) return;
        if (mode === mixModeRef.current) setBeforeAfterPosition(audio.currentTime);
        if (Number.isFinite(audio.duration)) setBeforeAfterDuration(audio.duration);
        // Keep the inactive version parked at the same timestamp while the
        // active version plays. This makes the toggle a true handoff instead
        // of a seek on a media element that may still be loading.
        if (mode === mixModeRef.current && !crossfadeActiveRef.current) {
            syncAudioPosition(mode);
        }
    };

    const openGmailCompose = (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const subject = `${topic} — mixing or mastering inquiry`;
        const body = `Hi Charles,\n\nName: ${form.get('name')}\nEmail: ${form.get('email')}\nTopic: ${topic}\n\n${form.get('message')}\n\nThanks!`;
        const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('justonehart@gmail.com')}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = composeUrl;
    };

    useEffect(() => {
        document.querySelector('.audio-play-button')?.classList.toggle('is-playing', isBeforeAfterPlaying);
    }, [isBeforeAfterPlaying]);

    return <div className="site-shell">
        <SiteNav />

        <main id="top">
            <section className="hero wrap">
                <div className="hero-copy"><p className="eyebrow">Charles Agaloos · Mixing + mastering</p><h1>Make your<br /><em>music hit.</em></h1><p className="hero-intro">Mixing and mastering only for independent artists who want their records to feel bigger, cleaner, and unmistakably theirs.</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore the work <span>↓</span></a><a className="button button-ghost" href="#contact">Let’s talk <span>↗</span></a></div></div>
                <div className="hero-art"><div className="glow-ring ring-one"></div><div className="glow-ring ring-two"></div><div className="artist-orbit"><img src="/images/joh-pic.jpg" alt="JOH artist profile portrait" /></div><div className="wrapped-joh">JOH</div><div className="orbit-dot dot-one"></div><div className="orbit-dot dot-two"></div><span className="art-label label-one">LISTEN<br />CLOSELY</span><span className="art-label label-two">CA / JOH</span></div>
            </section>

            <section className="proof-bar wrap"><div><strong>02</strong><span>songs released<br />as JOH</span></div><div><strong>100K+</strong><span>Spotify streams<br />on a client release</span></div><div><strong>FL</strong><span>studio workflow<br />built in FL Studio</span></div><div><strong>∞</strong><span>detail in every<br />frequency</span></div></section>

            <section id="work" className="work-section wrap"><div className="section-heading"><div><p className="eyebrow">Client work · selected projects</p><h2>Records with<br /><em>something to say.</em></h2></div><p className="section-note">Mixes that translate.<br />Masters that stay clean.</p></div><div className="milestone"><div className="milestone-sticker">MILE<br />STONE<br />001</div><div><p className="eyebrow">A result worth celebrating</p><h3><em>Play No Games</em><br />passed 100K streams.</h3><p>Mixed and mastered for Ant$. From the first balance to the final master, every decision served the song.</p></div><div className="milestone-number">100<span>K</span><small>Spotify streams</small></div></div><div className="project-grid">{projects.map((project, index) => <article className="project-card" key={project.title}><div className={`project-art ${project.color}`}><img src={project.image} alt={`${project.title} cover art`} /><span className="project-number">0{index + 1}</span><span className="project-symbol">{index === 0 ? '◒' : index === 1 ? '✳' : '◌'}</span><a aria-label={`Listen to ${project.title} on Spotify`} className="play-button" href={project.spotifyUrl} target="_blank" rel="noreferrer">▶</a></div><div className="project-meta"><div><h3>{project.title}</h3><p>{project.artist}</p></div><div className="project-type"><span>{project.type}</span><small>{project.genre}</small></div></div><p className="project-note">{project.note}</p><a className="project-link" href={project.spotifyUrl} target="_blank" rel="noreferrer">Listen on Spotify ↗</a></article>)}</div></section>

            <section id="originals" className="originals-section wrap"><div className="section-heading"><div><p className="eyebrow">Artist work · selected releases</p><h2>My records,<br /><em>my sound.</em></h2></div><p className="section-note">Original music mixed and mastered<br />with the same attention to detail.</p></div><div className="original-grid">{originalProjects.map(project => <article className="original-card" key={project.title}><div className="project-art"><img src={project.image} alt={`${project.title} cover art`} /><a aria-label={`Listen to ${project.title} on Spotify`} className="play-button" href={project.spotifyUrl} target="_blank" rel="noreferrer">▶</a></div><div className="project-meta"><div><h3>{project.title}</h3><p>{project.artist}</p></div><div className="project-type"><span>{project.type}</span><small>Spotify release</small></div></div><a className="project-link" href={project.spotifyUrl} target="_blank" rel="noreferrer">Listen on Spotify ↗</a></article>)}</div></section>
            <section className="spotify-showcase wrap"><div className="spotify-showcase-copy"><p className="eyebrow">Artist profile · JOH</p><h2>Follow the<br /><em>music.</em></h2><p>Listen to my original releases and follow JOH on Spotify.</p><a className="spotify-showcase-button" href={spotifyArtistUrl} target="_blank" rel="noreferrer"><span>●</span> Follow JOH on Spotify ↗</a></div><div className="spotify-showcase-mark"><span>JOH</span><small>ORIGINAL MUSIC<br />ON SPOTIFY</small></div></section>

            <section id="before-after" className="before-after-section wrap"><div className="section-heading"><div><p className="eyebrow">Raw vs finished</p><h2>Hear the<br /><em>difference.</em></h2></div><p className="section-note">Toggle while playing.</p></div><div className="before-after-layout"><div className="before-after-playlist">{beforeAfterTracks.map((track, index) => <button className={activeBeforeAfter === index ? 'before-after-track active' : 'before-after-track'} key={track.title} onClick={() => changeBeforeAfterTrack(index)} type="button"><span>0{index + 1}</span><strong>{track.title}</strong><small>{track.artist}</small></button>)}</div><div className="before-after-player"><div className="before-after-player-top"><div><p className="eyebrow">{beforeAfterTracks[activeBeforeAfter].title}</p><h3>{mixMode === 'raw' ? 'Raw vocal' : 'Mixed vocal'}</h3></div><div className="mode-toggle"><button className={mixMode === 'raw' ? 'active' : ''} onClick={() => crossfadeTo('raw')} type="button">Raw</button><button className={mixMode === 'mixed' ? 'active' : ''} onClick={() => crossfadeTo('mixed')} type="button">Mixed</button></div></div><div className="vocal-audio-stack"><audio ref={rawAudioRef} className="vocal-audio" preload="auto" src={beforeAfterTracks[activeBeforeAfter].rawSrc} onCanPlay={() => syncAudioPosition('raw')} onLoadedMetadata={() => updateBeforeAfterProgress('raw')} onTimeUpdate={() => updateBeforeAfterProgress('raw')} onEnded={() => setIsBeforeAfterPlaying(false)}></audio><audio ref={mixedAudioRef} className="vocal-audio" preload="auto" src={beforeAfterTracks[activeBeforeAfter].mixedSrc} onCanPlay={() => syncAudioPosition('mixed')} onLoadedMetadata={() => updateBeforeAfterProgress('mixed')} onTimeUpdate={() => updateBeforeAfterProgress('mixed')} onEnded={() => setIsBeforeAfterPlaying(false)}></audio><div className="custom-audio-controls"><button className="audio-play-button" aria-label={isBeforeAfterPlaying ? 'Pause sample' : 'Play sample'} onClick={toggleBeforeAfterPlayback} type="button">{isBeforeAfterPlaying ? 'Ⅱ' : '▶'}</button><div className="audio-progress"><input aria-label="Sample progress" max={beforeAfterDuration || 0} min="0" step="0.01" type="range" value={Math.min(beforeAfterPosition, beforeAfterDuration || 0)} onChange={scrubBeforeAfter} /><div className="audio-time"><span>{formatAudioTime(beforeAfterPosition)}</span><span>{formatAudioTime(beforeAfterDuration)}</span></div></div></div></div><div className="before-after-player-footer"><span>RAW</span><div className="fake-waveform">{Array.from({ length: 26 }, (_, i) => <i key={i} style={{ '--height': `${24 + ((i * 31) % 70)}%` }}></i>)}</div><span>MIXED</span></div></div></div></section>
            <section id="tools" className="tools-section"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">The setup behind the sound</p><h2>Tools I trust.</h2></div><p className="section-note">Technical choices are part of<br />the creative conversation.</p></div><div className="tools-layout"><div className="daw-card"><span className="tool-kicker">PRIMARY DAW</span><strong>FL<br />Studio</strong><div className="daw-wave">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--height': `${25 + ((i * 43) % 70)}%` }}></i>)}</div><small>Mixing · editing · mastering</small></div><div className="plugin-list">{pluginGroups.map(([title, ...items]) => <div className="plugin-group" key={title}><h3>{title}</h3><div>{items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div></div></div></section>

            <section id="about" className="about-section"><div className="wrap about-grid"><div><p className="eyebrow">Artist profile</p><h2>Meet</h2><div className="artist-profile-visual"><div className="profile-portrait"><img src="/images/joh-pic.jpg" alt="JOH artist portrait" /></div><img className="joh-badge" src="/images/joh-badge.png" alt="JOH, 02 releases" /></div></div><div className="about-copy"><p className="lead">I also release music as <strong>JOH</strong>. Having two songs out on Spotify and other digital platforms keeps me close to the artist experience — the excitement, the vulnerability, and the responsibility of putting a record into the world.</p><p>That perspective shapes how I work with clients. I listen for the emotional center first, then use the technical tools to make it clearer, stronger, and easier to feel.</p><div className="about-links"><a href="#work">See client work <span>↗</span></a><a href="#contact">Work with Charles <span>↗</span></a><a href={spotifyArtistUrl} target="_blank" rel="noreferrer">Spotify artist profile <span>↗</span></a></div></div></div></section>
            <section id="services" className="services-section wrap"><div className="section-heading"><div><p className="eyebrow">Ways I can help</p><h2>Make the record<br /><em>feel finished.</em></h2></div></div><div className="service-grid">{services.map(([number, title, description]) => <article className="service-card" key={title}><span className="service-number">{number}</span><h3>{title}</h3><p>{description}</p><a href="#contact">Ask about this service ↗</a></article>)}</div></section>

            <section className="audio-section"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Listen in context</p><h2>Hear the<br /><em>finished records.</em></h2></div><p className="section-note">Spotify previews from selected<br />client and artist releases.</p></div><div className="audio-grid">{[...projects.slice(0, 2), originalProjects[0]].map(project => <article className="audio-card" key={project.title}><div className="audio-card-art"><img src={project.image} alt={`${project.title} cover art`} /></div><div><p className="eyebrow">{project.type}</p><h3>{project.title}</h3><p>{project.artist}</p><a className="audio-link" href={project.spotifyUrl} target="_blank" rel="noreferrer">Open on Spotify ↗</a></div></article>)}</div><p className="audio-note">Private before-and-after mix examples can be added here when you’re ready to share them.</p></div></section>

            <section id="process" className="process-section wrap"><div className="section-heading"><div><p className="eyebrow">A clear path from rough to release</p><h2>How we<br /><em>work together.</em></h2></div><p className="section-note">Good communication is part<br />of a good mix.</p></div><div className="process-grid">{processSteps.map(([number, title, description]) => <article className="process-step" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>

            <section className="proof-section"><div className="wrap proof-layout"><div><p className="eyebrow">Client result</p><h2>Proof that<br /><em>translates.</em></h2></div><div className="proof-quote"><p>“Play No Games” crossed <strong>100K Spotify streams</strong> after being mixed and mastered for Ant$.</p><small>Selected client credit · Mixed + mastered · Spotify release</small><a href="https://open.spotify.com/track/4LKMwbD4qi6dawvR5Ez6Ee" target="_blank" rel="noreferrer">Listen to the release ↗</a></div></div></section>

            <section className="faq-section wrap"><div className="section-heading"><div><p className="eyebrow">Good to know</p><h2>Questions,<br /><em>answered.</em></h2></div><p className="section-note">If you don’t see your answer,<br />send me a message.</p></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>

            <section className="social-section"><div className="wrap social-row"><div><p className="eyebrow">Keep listening</p><h3>More music by Charles / JOH.</h3></div><div className="social-links"><a href="#originals">Selected releases ↗</a><a href={spotifyArtistUrl} target="_blank" rel="noreferrer">Spotify artist profile ↗</a><a href="#contact">Start a conversation ↗</a></div></div></section>
            <section id="contact" className="contact-section"><div className="wrap contact-layout"><div className="contact-intro"><p className="eyebrow">Let’s make it translate</p><h2>Write about<br /><em>your record.</em></h2><p>Tell me where the song is at and what you want it to become. Your message will open in Gmail, ready for you to review and send.</p><small>Direct email · justonehart@gmail.com</small></div><form className="contact-form" onSubmit={openGmailCompose}><div className="contact-form-heading"><span className="contact-icon">✉</span><div><h3>Start a conversation.</h3><p>Share a few details and I’ll take it from there.</p></div></div><div className="contact-topics"><span>I’m reaching out about</span><div className="topic-options">{['New project', 'Work opportunity', 'Collaboration', 'General inquiry'].map(option => <button className={topic === option ? 'topic-option active' : 'topic-option'} key={option} onClick={() => setTopic(option)} type="button">{option}</button>)}</div></div><div className="contact-fields"><label>Your name *<input name="name" placeholder="Your full name" required /></label><label>Email address *<input name="email" type="email" placeholder="you@example.com" required /></label></div><label className="message-field">Your message *<textarea name="message" placeholder="What are you working on, and where could I help?" required></textarea></label><div className="contact-submit-row"><small>Your email is only used to reply.</small><button className="contact-submit" type="submit">Prepare Gmail message <span>↗</span></button></div></form></div></section>

        </main>
        <footer className="footer wrap"><span>© {new Date().getFullYear()} Charles Agaloos</span><span>Clean records. Honest collaboration.</span><a href="#contact">Email Charles ↗</a></footer>
    </div>;
}

createRoot(document.getElementById('app')).render(<App />);
