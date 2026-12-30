import { useEffect, useState } from 'react';
import boogif from '../asset/capoo-waiting.gif';
import './ThanhLoading.css';
function ThanhLoading() {
    const [w, setW] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setW((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 24);

        return () => clearInterval(interval);
    }, []);
    return (
        <div className='wrapper_loading'>
            <div style={{width:'100%', textAlign: 'center'}}>
                <img src={boogif} alt='sach' style={{ width: '100px', padding: '0', margin: '0' }} /><br />
                <div style={{paddingTop:'10px'}}>Đang tải dữ liệu: {w}%</div> 
                <div className="thanhtientrinh">
                    <div className="tientrinh" style={{ width: `${w}%` }}></div>
                </div>
            </div>
        </div>
    );
}
export default ThanhLoading;