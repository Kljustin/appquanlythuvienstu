import { useEffect, useState } from 'react';
import sach from '../asset/sach.jpg';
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
                <img src={sach} alt='sach' style={{ width: '55px', padding: '0', margin: '0' }} /><br />
                <div style={{paddingTop:'10px'}}>Chờ xíu nha</div> 
                <div className="thanhtientrinh">
                    <div className="tientrinh" style={{ width: `${w}%` }}></div>
                </div>
            </div>
        </div>
    );
}
export default ThanhLoading;