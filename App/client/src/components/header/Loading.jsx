import React, { useEffect, useState } from 'react';
import '../../assets/css/section/loading.css';

const Loading = () => {
    const [progress, setProgress] = useState(0);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        const images = Array.from(document.querySelectorAll('#wrap img'))
            .filter(image => image.loading !== 'lazy');
        const total = images.length + 2;
        let completed = 0;
        let active = true;
        let finishTimer;
        const deadline = window.setTimeout(() => setDismissed(true), 12000);

        function advance() {
            if (!active) return;
            completed += 1;
            setProgress(Math.floor(completed * 100 / total));
            if (completed === total) {
                window.clearTimeout(deadline);
                finishTimer = window.setTimeout(() => setDismissed(true), 180);
            }
        }

        const stopWatching = images.map(image => {
            if (image.complete) {
                advance();
                return () => {};
            }
            function settle() {
                cleanup();
                advance();
            }
            function cleanup() {
                image.removeEventListener('load', settle);
                image.removeEventListener('error', settle);
            }
            image.addEventListener('load', settle);
            image.addEventListener('error', settle);
            return cleanup;
        });

        if (document.readyState === 'complete') advance();
        else window.addEventListener('load', advance, { once: true });

        Promise.resolve(document.fonts?.ready).then(advance, advance);

        return () => {
            active = false;
            stopWatching.forEach(stop => stop());
            window.removeEventListener('load', advance);
            window.clearTimeout(deadline);
            window.clearTimeout(finishTimer);
        };
    }, []);

    return (
        <div
            className={`loader loading-page${dismissed ? ' fade-out' : ''}`}
            id="loader"
            aria-hidden={dismissed}
        >
            <div className="loader-logo-wrap">
                <div className="main_logo" aria-hidden="true">
                    <svg viewBox="0 0 1900 250">
                        <defs>
                            <linearGradient id="loading-progress-fill" x1="0" y1="100%" x2="0" y2="0">
                                <stop offset={`${progress}%`} stopColor="var(--main-color)" />
                                <stop offset={`${progress}%`} stopColor="var(--main-color)" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <text x="50%" y="50%" textAnchor="middle" dy="50">loading</text>
                    </svg>
                </div>
                <div
                    className="counter"
                    role="progressbar"
                    aria-label="페이지 로딩"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress}
                >
                    <span>{progress}%</span>
                </div>
            </div>
        </div>
    );
};

export default Loading;
