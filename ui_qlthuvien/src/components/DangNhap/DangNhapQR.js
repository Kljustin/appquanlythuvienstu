import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";
import './css/DangNhapQR.css';
import Api from "../Api/Api";
import ThanhLoading from "../ThanhLoading/ThanhLoading";
import { toast } from "react-toastify";

function DangNhapQR() {
    const [scanning, setScanning] = useState(false);
    const qrCodeRef = useRef(null);
    const html5QrCodeRef = useRef(null);
    const navigate = useNavigate();
    const [loadingDN, setLoadingDN] = useState(false);

    const tachMa = (ma) => {
        const parts = ma.split("_");
        if (parts.length !== 3) return null;
        return {
            ma: parts[0],
            ten: parts[1]
        };
    }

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
                    if (!kiemTraMa(decodedText)) {
                        return;
                    }
                    setScanning(false);
                    await html5QrCodeRef.current.stop();
                    await html5QrCodeRef.current.clear();
                    const ma = tachMa(decodedText);
                    try {
                        setLoadingDN(true);
                        const response = await Api.post('Nguoidung/dangnhapmail', {
                            mand: ma.ma,
                            tennd: ma.ten
                        })
                        sessionStorage.setItem("ma", response.data.mand);
                        sessionStorage.setItem("ten", response.data.tennd);
                        sessionStorage.setItem("tokendn", response.data.tokendn);
                        navigate('/trangchu');
                        toast.success("Đăng nhập thành công!", {
                            autoClose: 5000
                        });
                    }
                    catch {
                        setLoadingDN(false);
                        toast.error('Có lỗi xảy ra khi kết nối server!', {
                            autoClose: 5000
                        });
                        return;
                    }
                },
                (errorMessage) => { }
            );
        } catch (err) {
            toast.error('Có lỗi khi khởi động camera!', {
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
            } catch (e) { }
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

    if (loadingDN) {
        return (<ThanhLoading />)
    }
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
        </div>
    );
}

export default DangNhapQR;