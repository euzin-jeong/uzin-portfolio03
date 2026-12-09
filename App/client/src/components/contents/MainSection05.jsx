import React from 'react'
import { Link } from 'react-router-dom'
import hoodieBicycle from '../../assets/img/euzin-hoodie-bicycle.png';
import footLogoBlue from '../../assets/img/foot_logo_blue.png';

const MainSection05 = () => {
    return (
        <footer id="footer" className="cont_container">
            <svg className="footer_bicycle_palette" width="0" height="0" aria-hidden="true">
                <defs>
                    <filter id="footer-bicycle-colors" colorInterpolationFilters="sRGB">
                        <feColorMatrix values="0 1 0 0 0  0 1 0 0 0  0 1 0 0 0  0 0 0 1 0" />
                        <feComponentTransfer>
                            <feFuncR type="table" tableValues="0.031373 0.031373 0.282353 0.533333 0.533333" />
                            <feFuncG type="table" tableValues="0.129412 0.129412 0.523529 0.917647 0.917647" />
                            <feFuncB type="table" tableValues="0.184314 0.184314 0.503922 0.823529 0.823529" />
                        </feComponentTransfer>
                    </filter>
                </defs>
            </svg>
            <h3 className="cont_title">Please get in touch!</h3>
            <p className="cont_ment">I'm always here, waiting.</p>
            <p className="cont_ment en">by Euzin</p>
            <div className="infor_cont">
                <div className="infor_box">
                    <div className="infor_title">
                        <h4>information about me</h4>
                        <div className="ko">
                            Frontend Developer<br />
                            Web Publisher
                        </div>
                    </div>
                    <p className="ko">
                        NAME . 정유진<br />
                        EMAIL . <a href='mailto:dbwls9038@naver.com'>dbwls9038@naver.com</a><br />
                        GITHUB. <a href="https://github.com/euzin-jeong">https://github.com/euzin-jeong</a>
                    </p>
                    <div className="infor_btn">
                        <p className="en2">I'd love to connect.</p>
                        <Link to="mailto:dbwls9038@naver.com">Send email</Link>
                    </div>
                </div>
                <div className="infor_right">
                    <span className="character_art bicycle_art bike_img" aria-hidden="true">
                        <img src={hoodieBicycle} alt="" />
                    </span>
                    <img className="foot_logo" src={footLogoBlue} alt="" aria-hidden="true" />
                </div>
            </div>
        </footer>
    )
}

export default MainSection05