// ==============================================
// Firebase Configuration and Authentication
// ==============================================

const firebaseConfig = {
    apiKey: "AIzaSyAn1qWE99a04gmFAYZjzJi4FNBs-mh_Vbg",
    authDomain: "pomodoro-7dd18.firebaseapp.com",
    projectId: "pomodoro-7dd18",
    storageBucket: "pomodoro-7dd18.firebasestorage.app",
    messagingSenderId: "934908066988",
    appId: "1:934908066988:web:cccaef99a882ca4c163309",
    measurementId: "G-68QV08GBVQ"
};

let app, auth, db;

function initFirebase() {
    if (typeof firebase !== 'undefined') {
        try {
            app = firebase.initializeApp(firebaseConfig);
            auth = firebase.auth();
            db = firebase.firestore();

            window.auth = auth;
            window.db = db;

            console.log("Firebase initialized successfully");

            auth.onAuthStateChanged((user) => {
                const loginBtn = document.getElementById('googleLoginBtn');
                const userProfile = document.getElementById('userProfile');
                const userName = document.getElementById('userName');
                const userInitial = document.getElementById('userInitial');
                const userAvatar = document.getElementById('userAvatar');

                // Main Top Profile elements
                const mainTopProfile = document.getElementById('mainTopProfile');
                const mainTopName = document.getElementById('mainTopName');
                const mainTopInitial = document.getElementById('mainTopInitial');
                const mainTopAvatar = document.getElementById('mainTopAvatar');

                window.currentUser = user;

                if (user) {
                    console.log("User logged in:", user.displayName);
                    if (loginBtn) loginBtn.style.display = 'none';
                    if (userProfile) {
                        userProfile.style.display = 'flex';
                        if (userName) userName.textContent = user.displayName;

                        // 아바타 혹은 이니셜 표시
                        if (user.photoURL && userAvatar) {
                            userAvatar.src = user.photoURL;
                            userAvatar.style.display = 'block';
                            if (userInitial) userInitial.style.display = 'none';
                        } else {
                            if (userAvatar) userAvatar.style.display = 'none';
                            if (userInitial) {
                                userInitial.style.display = 'flex';
                                if (user.displayName) {
                                    userInitial.textContent = user.displayName.charAt(0).toUpperCase();
                                }
                            }
                        }
                    }

                    // Main Top Profile Update
                    if (mainTopProfile) {
                        mainTopProfile.style.display = 'flex';
                        if (mainTopName) mainTopName.textContent = user.displayName;

                        if (user.photoURL && mainTopAvatar) {
                            mainTopAvatar.src = user.photoURL;
                            mainTopAvatar.style.display = 'block';
                            if (mainTopInitial) mainTopInitial.style.display = 'none';
                        } else {
                            if (mainTopAvatar) mainTopAvatar.style.display = 'none';
                            if (mainTopInitial) {
                                mainTopInitial.style.display = 'flex';
                                if (user.displayName) {
                                    mainTopInitial.textContent = user.displayName.charAt(0).toUpperCase();
                                }
                            }
                        }
                    }

                    loadFromFirestore(user.uid);

                    const lbLoginBanner = document.getElementById('lbLoginBanner');
                    if (lbLoginBanner) lbLoginBanner.style.display = 'none';

                    if (window.leaderboardManager && document.getElementById('leaderboardView')?.classList.contains('active')) {
                        window.leaderboardManager.onEnterLeaderboard();
                    }
                } else {
                    window.currentUser = null;
                    console.log("User logged out");
                    if (loginBtn) loginBtn.style.display = 'flex';
                    if (userProfile) userProfile.style.display = 'none';
                    if (mainTopProfile) mainTopProfile.style.display = 'none';

                    const lbLoginBanner = document.getElementById('lbLoginBanner');
                    if (lbLoginBanner) lbLoginBanner.style.display = 'flex';

                    if (window.leaderboardManager && document.getElementById('leaderboardView')?.classList.contains('active')) {
                        window.leaderboardManager.onEnterLeaderboard();
                    }
                }
            });

        } catch (e) {
            console.error("Firebase initialization failed:", e);
        }
    } else {
        console.error("Firebase library not loaded");
    }
}

async function saveToFirestore(collectionName, data) {
    if (!auth || !auth.currentUser) return;

    const uid = auth.currentUser.uid;
    try {
        await db.collection('users').doc(uid).collection(collectionName).doc('data').set({
            items: data,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log(`Saved ${collectionName} to Firestore`);

        // 세션 저장 시 리더보드도 자동 업데이트
        if (collectionName === 'sessions' && window.leaderboardManager) {
            setTimeout(() => {
                window.leaderboardManager.uploadUserStats();
            }, 500);
        }

    } catch (error) {
        console.error(`Error saving ${collectionName}:`, error);
    }
}

async function loadFromFirestore(uid) {
    console.log("Loading data from Firestore...");
    try {
        const todoDoc = await db.collection('users').doc(uid).collection('todos').doc('data').get();
        if (todoDoc.exists) {
            const data = todoDoc.data();
            const todos = data.items || [];
            localStorage.setItem('todos', JSON.stringify(todos));
            if (window.renderTodos) window.renderTodos();
            if (window.renderTasksList) window.renderTasksList();
            if (typeof updateGlobalTodos === 'function') updateGlobalTodos(todos);
            console.log("Loaded todos");
        }

        const settingsDoc = await db.collection('users').doc(uid).collection('settings').doc('data').get();
        if (settingsDoc.exists) {
            const data = settingsDoc.data();
            const settings = data.items || {};
            localStorage.setItem('settings', JSON.stringify(settings));
            if (window.initSettings) window.initSettings();
            console.log("Loaded settings");
        }

        const sessionDoc = await db.collection('users').doc(uid).collection('sessions').doc('data').get();
        if (sessionDoc.exists) {
            const data = sessionDoc.data();
            const sessions = data.items || [];
            localStorage.setItem('focusSessions', JSON.stringify(sessions));
            if (window.statsManager) {
                window.statsManager.sessions = sessions;
                window.statsManager.updateStats();
            }
            console.log("Loaded sessions");
        }

        console.log("Data sync complete");

    } catch (error) {
        console.error("Error loading data:", error);
    }
}

function googleLogin() {
    if (window.Capacitor?.isNativePlatform()) {
        alert('현재 앱 버전은 로그인 없이 모든 기능을 기기 내부 저장소로 바로 사용할 수 있습니다. 클라우드 동기화는 향후 업데이트에서 지원됩니다.');
        return;
    }
    if (!auth) {
        alert('현재 오프라인/로컬 모드로 실행 중입니다. 로그인 없이 모든 타이머·통계 기능을 사용할 수 있습니다.');
        return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
        .then((result) => {
            console.log("로그인 성공:", result.user.displayName);
        }).catch((error) => {
            console.warn("로그인 안내:", error.code || error.message);
            if (error.code === 'auth/popup-blocked') {
                alert('팝업이 차단됐습니다. 브라우저 설정에서 팝업을 허용해주세요.');
            } else if (error.code === 'auth/cancelled-popup-request' || error.code === 'auth/popup-closed-by-user') {
                // 사용자가 직접 닫음, 무시
            } else if (error.code === 'auth/operation-not-supported-in-this-environment' || error.code === 'auth/unauthorized-domain') {
                alert('현재 환경에서는 로컬 저장 모드로 동작합니다. 로그인 없이 모든 핵심 기능을 이용하실 수 있습니다.');
            } else {
                alert('일시적으로 로그인할 수 없습니다. 로컬 저장 모드로 계속 이용하실 수 있습니다.');
            }
        });
}

function googleLogout() {
    if (!auth) return;
    auth.signOut().then(() => {
        console.log('로그아웃 완료');
    });
}

window.saveToFirestore = saveToFirestore;
window.googleLogin = googleLogin;
window.googleLogout = googleLogout;
window.initFirebase = initFirebase;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFirebase);
} else {
    initFirebase();
}
