import React from 'react';
import classNames from 'classnames';
import styles from './LaboratoryBoard.css';

const positions = [[147, 122], [187, 94], [227, 122], [187, 150], [276, 122]];
const channels = [
    ['light', '#b57805', 'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10l2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0'],
    ['sound', '#7852bf', 'M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4'],
    ['slider', '#00836b', 'M2 12h6m6 0h8M8 6h6v12H8z']
];

const Board = ({sample, labels}) => (
    <svg className={classNames(styles.board, !sample && styles.offline)} viewBox="0 0 310 178"
        role="img" aria-label={labels.laboratory}>
        <rect width="310" height="178" rx="14" fill="#075a48"/>
        <rect x="4" y="4" width="302" height="170" rx="11" fill="none" stroke="#559280"/>
        <g stroke="#39816d" strokeWidth="1.4" fill="none">
            <path d="M37 49v24l16 16h52l23 23M37 55h-6v21l19 19h49l24 24M34 144h13l22 21h49l15-15M249 36h36v46l-17 17M243 39h35v38l-15 15"/>
        </g>
        {[[14,14],[296,14],[14,164],[296,164]].map(([x,y]) =>
            <circle key={x+'-'+y} cx={x} cy={y} r="4" fill="#123d34" stroke="#bdcbb8" strokeWidth="2"/>)}
        <g fill="#cceddd">
            <text x="54" y="63" fontSize="13" letterSpacing="2">РОББО</text>
            <text x="73" y="79" fontSize="9">LAB</text>
        </g>
        <rect x="35" y="18" width="181" height="19" rx="4" fill="#9ebbb3"/>
        <path d="M44 28H207" stroke="#152c30" strokeWidth="6" strokeLinecap="round"/>
        {sample && <g transform={`translate(${44 + sample.slider * 1.63} 28)`}>
            <rect x="-7" y="-13" width="14" height="26" rx="3" fill="#192b30"/>
            <path d="M0 -9V9" stroke="#fff" strokeWidth="2"/>
        </g>}
        <circle cx="257" cy="27" r="13" stroke="#9abbb1" strokeWidth="4" fill="#122d2d"/>
        <circle cx="257" cy="27" r="5" fill="#091e20"/>
        {Array.from({length: 11}, (_, i) => {
            const color = ['#77ff76','#ffe255'][i] || '#ff504b';
            const level = sample && sample.leds[i];
            return (
                <g key={i} transform={`translate(${i<3 ? 102+i*18 : 164+(i-3)*16} 56)`}>
                    {level > 0 && <circle r="9" fill={color} opacity=".22"/>}
                    <circle r="5.6" fill="#153b39" stroke={level === null ? '#7ba096' : color} strokeWidth="1.6"/>
                    <circle r="5" fill={color} opacity={Math.sqrt((level || 0)/255)}/>
                    {i>=3 && <text y="19" fill="#d2e7de" fontSize="10">{i-3}</text>}
                </g>
            );
        })}
        <g fill="#d4b776">{Array.from({length:10},(_,i)=><rect key={i} x="16" y={47+i*10} width="6" height="6" rx="1"/>)}</g>
        <g transform="translate(78 130)">
            <circle r="27" fill="#142e30" stroke="#a3b6ae" strokeWidth="2"/>
            {[19,14,9,4].map(r=><circle key={r} r={r} fill="none" stroke="#48605e" strokeWidth="2"/>)}
        </g>
        {positions.map(([x,y],i) => {
            const down = sample && sample.keys[i];
            return (
                <g key={i} transform={`translate(${x} ${y})`}>
                    <title>{labels.button} {i+1}{sample ? ' · '+labels[String(down)] : ''}</title>
                    <rect x="-15" y="-15" width="30" height="31" rx="6" fill="#0f3732"/>
                    <circle cy={down ? 1 : -1} r="12" fill={down ? '#ffe36b' : '#f1f5f2'} stroke={down ? '#ffc934' : '#b6ccc3'} strokeWidth="2"/>
                    <text y={down ? 5 : 3} fill="#183c38" fontSize="14">{i+1}</text>
                </g>
            );
        })}
    </svg>
);

const LaboratoryBoard = ({sample, history, labels}) => (
    <div className={styles.panel}>
        <Board sample={sample} labels={labels}/>
        <div className={styles.legend}><span>0–100</span><span>{labels.history}</span></div>
        {channels.map(([name,color,icon]) => {
            const points = history.map(({time,data}) =>
                [140 - (history[history.length-1].time-time)*0.014, 27-data[name]*0.24]);
            const line = points.map(pair=>pair.join(',')).join(' ');
            return (
                <div key={name} className={styles.channel}>
                    <span className={styles.label}>
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                            <path d={icon} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"/>
                        </svg>{labels[name]}
                    </span>
                    <svg className={styles.graph} viewBox="0 0 140 30" aria-hidden="true">
                        <path d="M0 15H140" stroke="#d8e1e6" strokeDasharray="3 3"/>
                        {points.length > 0 && <g>
                            <polygon points={`${points[0][0]},30 ${line} 140,30`} fill={color} opacity=".12"/>
                            <polyline points={line} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
                        </g>}
                    </svg>
                    <strong>{sample ? sample[name] : '—'}</strong>
                </div>
            );
        })}
    </div>
);
export default LaboratoryBoard;
