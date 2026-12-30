import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";
import './css/DangKyQR.css';
import { toast } from "react-toastify";

function DangKyQR() {
    const [kq, setKq] = useState("");
    const [scanning, setScanning] = useState(false);
    const qrCodeRef = useRef(null);
    const html5QrCodeRef = useRef(null);
    const navigate = useNavigate();

    const kiemTraMa = (ma) => {
        const parts = ma.split("_");

        if (parts.length !== 3) return false;

        let coMaDH = false;
        let coTen = false;
        let coNgay = false;

        for (const part of parts) {
            if (/^DH\d{8}$/.test(part)) {
                coMaDH = true;
            } else if (/^\d{2}[.]\d{2}[.]\d{4}$/.test(part)) {
                coNgay = true;
            } else if (/^[^\s_]+$/.test(part)) {
                coTen = true;
            }
        }

        return coMaDH && coTen && coNgay;
    }

    const batDauQuet = async () => {
        setKq("");
        setScanning(true);
        const config = {
            fps: 30, qrbox: { width: 200, height: 200 },
            showScanRegion: false,
            showScanRegionHighlight: false
        };
        const qrRegionId = "qr-reader";

        html5QrCodeRef.current = new Html5Qrcode(qrRegionId);
        try {
            await html5QrCodeRef.current.start(
                { facingMode: "environment" }, // camera sau
                config,
                async (decodedText, decodedResult) => {
                    setKq(decodedText);
                    setScanning(false);
                    await html5QrCodeRef.current.stop();
                    await html5QrCodeRef.current.clear();
                },
                (errorMessage) => { }
            );
        } catch (err) {
            toast.error('Lỗi khởi động camera!', {
                autoClose: 5000
            });
            setScanning(false);
        }
    };
    const ngungQuet = async () => {
        if (html5QrCodeRef.current) {
            try {
                await html5QrCodeRef.current.stop();
                await html5QrCodeRef.current.clear();
            } catch (e) {}
            html5QrCodeRef.current = null;
        }
        setScanning(false);
    };

    useEffect(() => {
        const handlePopState = () => {
            ngungQuet();
        };

        window.addEventListener("popstate", handlePopState);

        return () => {
            ngungQuet(); // khi unmount
            window.removeEventListener("popstate", handlePopState);
        };
    }, []);

    return (
        <div style={{ width: '100%', textAlign: 'center' }}>
            <button onClick={batDauQuet} disabled={scanning} className="btn btn-primary form-control">
                {scanning ? "Đang quét..." : "Bật quét QR"}
            </button>
            <button onClick={ngungQuet} disabled={!scanning} className="btn btn-danger form-control">
                {!scanning ? "Đã tắt" : "Tắt quét QR"}
            </button>
            <div style={{ width: '100%', marginTop: 20, textAlign: 'center', alignContent: 'center' }}>
                <div id="qr-reader" ref={qrCodeRef} style={{
                    width: "500px", margin: '20px auto',
                    display: 'block'
                }}></div>
            </div>

            {kq && (
                <div>
                    <p>Quét thành công!</p>
                    {
                        kiemTraMa(kq) ?
                            <button className="form-control btn btn-success"
                                onClick={() => { navigate('/taikhoannguoidung/dangkyqr/formdkqr', { state: { maqr: kq } }) }}>
                                Đăng ký tài khoản</button>
                            :
                            <div className="alert alert-danger">
                                Mã QR không hợp lệ. Vui lòng quét lại.
                            </div>
                    }
                </div>
            )}
        </div>
    );
}

export default DangKyQR;