import React, { useLayoutEffect, useRef } from 'react'
import harugyeol from '../../assets/img/harugyeol-portfolio-card.png';
import mobile02 from '../../assets/img/mobile02.png';
import macbook from '../../assets/img/Macbook.png';
import { timeLine } from '../../assets/js/timeLine';


const MainSection01One = () => {

    const sectionRef = useRef(null);
    useLayoutEffect(() => timeLine(sectionRef.current), []);

    return (
        <div ref={sectionRef} id="mainMobile" className="main_mobile">
            <div className="mobile_ani">
                <div className="mobile01">
                    <img className="i1" src={mobile02} alt="" aria-hidden="true" />
                </div>
                <div className="macbook">
                    <img className="i2" src={macbook} alt="" aria-hidden="true" />
                </div>
                <div className="mobile02">
                    <img className="i3" src={harugyeol} width="505" height="586" alt="하루결 앱의 오늘의 습관 화면" />
                </div>
            </div>

        </div>


    )


}

export default MainSection01One