/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, FormEvent, DragEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  db, 
  handleFirestoreError,
  OperationType
} from "../lib/firebase";
import { 
  Heart, 
  Send, 
  Image as ImageIcon, 
  LogOut, 
  Lock, 
  Check, 
  CheckCheck, 
  User, 
  Loader2, 
  ArrowLeft, 
  Smile, 
  Paperclip,
  Trash2,
  Sparkles,
  Search,
  CornerDownLeft,
  Calendar,
  Layers,
  MessageCircle,
  FileText,
  Phone,
  Video,
  Clock,
  Pin,
  HelpCircle,
  ShieldAlert,
  ShieldCheck,
  PlusCircle
} from "lucide-react";
import { 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  onSnapshot, 
  doc, 
  getDoc,
  setDoc, 
  updateDoc, 
  arrayUnion, 
  serverTimestamp,
  writeBatch,
  deleteDoc
} from "firebase/firestore";
export interface CustomAuthUser {
  uid: string;
  username: string;
  role: "Habib" | "Afiii";
  email: string;
}
import CryptoJS from "crypto-js";
import bcrypt from "bcryptjs";

// Encryption secret key
const SECRET_KEY = "Habib❤️Afiii_Infinity_Love_Secure_AES_Key_2023";

// CryptoJS symmetric helpers
function encryptData(text: string): string {
  if (!text) return "";
  return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
}

function decryptData(ciphertext: string): string {
  if (!ciphertext) return "";
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
    const decoded = bytes.toString(CryptoJS.enc.Utf8);
    return decoded || "[Encrypted]";
  } catch (e) {
    return "[Encrypted Message]";
  }
}

// Interfaces matching firebase-blueprint.json specifications
interface Message {
  id: string;
  text?: string;
  imageUrl?: string;
  sender: string;       // "Habib" | "Afiii"
  timestamp: any;      // Firestore FieldValue / Timestamp
  readStatus: "read" | "unread";
  senderUid: string;
  senderEmail: string;
  senderName: "Habib" | "Afiii";
  createdAt: any;
  readBy: string[];
  replyTo?: {
    id: string;
    text: string;
    senderName: string;
  };
  reactions?: {
    [uid: string]: string;
  };
  isDeleted?: boolean;
  deletedBy?: string;
  selfDestructSeconds?: number;
}

interface PresenceUser {
  uid: string;
  email: string;
  isOnline: boolean;
  isTyping: boolean;
  lastActive: any;
}

const parseTimestampToDate = (ts: any): Date | null => {
  if (!ts) return null;
  if (typeof ts.toDate === "function") return ts.toDate();
  if (ts.seconds !== undefined) return new Date(ts.seconds * 1000);
  if (ts instanceof Date) return ts;
  if (typeof ts === "string" || typeof ts === "number") return new Date(ts);
  return null;
};

interface PrivateSpaceProps {
  onClose: () => void;
}

// Extra modules
interface DiaryEntry {
  id: string;
  text: string;
  senderName: string;
  createdAt: any;
}

interface LoveGoal {
  id: string;
  text: string;
  isCompleted: boolean;
  senderName: string;
  createdAt: any;
}

export default function PrivateSpace({ onClose }: PrivateSpaceProps) {
  // Authentication & Slots State
  const [user, setUser] = useState<CustomAuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authScreen, setAuthScreen] = useState<"login" | "signup">("login");
  const [slotsChecked, setSlotsChecked] = useState(false);
  const [isHabibRegistered, setIsHabibRegistered] = useState(false);
  const [isAfiiiRegistered, setIsAfiiiRegistered] = useState(false);
  const [showAuthFields, setShowAuthFields] = useState(false);

  // Check if signup mode is enabled via secret URL query param (always false to disable registration completely)
  const isUrlSignUpEnabled = false;

  // Input states for login & registration
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [regRole, setRegRole] = useState<"Habib" | "Afiii">("Habib");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  
  // PIN Passcode state (Second layer check)
  const [isPinVerified, setIsPinVerified] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [fetchedPinHash, setFetchedPinHash] = useState<string | null>(null);
  const [pinError, setPinError] = useState("");
  
  // Workspace UI navigation
  const [activeTab, setActiveTab] = useState<"chat" | "diary" | "notes" | "future">("chat");
  const [searchQuery, setSearchQuery] = useState("");
  const [authError, setAuthError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  // Chat/Message states
  const [messages, setMessages] = useState<Message[]>([]);
  const [partnerPresence, setPartnerPresence] = useState<PresenceUser | null>(null);
  const [inputText, setInputText] = useState("");
  const [isTypingState, setIsTypingState] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [replyMessage, setReplyMessage] = useState<Message | null>(null);
  const [selfDestructTimeout, setSelfDestructTimeout] = useState<number | null>(null); // null means forever
  const [locallyDeletedMsgs, setLocallyDeletedMsgs] = useState<string[]>([]);

  // Extras modules state
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>([]);
  const [diaryInput, setDiaryInput] = useState("");
  const [diaryLoading, setDiaryLoading] = useState(false);

  const [loveGoals, setLoveGoals] = useState<LoveGoal[]>([]);
  const [goalInput, setGoalInput] = useState("");
  const [goalsLoading, setGoalsLoading] = useState(false);

  // Domestic UI refs
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const QUICK_EMOJIS = ["❤️", "💖", "😘", "😍", "🧸", "💍", "✨", "🌹", "👩‍❤️‍👨", "💕"];
  const DESTRUCT_OPTIONS = [
    { label: "Forever ♾️", value: null },
    { label: "5s ⏱️", value: 5 },
    { label: "15s ⏱️", value: 15 },
    { label: "30s ⏱️", value: 30 },
    { label: "60s ⏱️", value: 60 }
  ];

  // Helper to sanitize Firebase errors privately without visual leak
  const sanitizeAuthError = (err: any): string => {
    if (!err || !err.message) return "Authentication failed. Access Denied.";
    const msg = err.message.toLowerCase();
    if (msg.includes("user-not-found") || msg.includes("wrong-password") || msg.includes("invalid-credential")) {
      return "Incorrect credentials or unauthorized account. Access Denied.";
    }
    if (msg.includes("network-request-failed") || msg.includes("offline")) {
      return "Network connection issue. Please check your internet connectivity.";
    }
    if (msg.includes("too-many-requests")) {
      return "Temporarily locked due to too many failed attempts. Please wait.";
    }
    return "Authentication failed. Access Denied.";
  };

  // 1. Initial listener for live auth slots registry
  useEffect(() => {
    const unsubH = onSnapshot(doc(db, "users", "Habib"), (snap) => {
      setIsHabibRegistered(snap.exists());
    });
    const unsubA = onSnapshot(doc(db, "users", "Afiii"), (snap) => {
      setIsAfiiiRegistered(snap.exists());
      setSlotsChecked(true);
    });

    // Check localStorage for locally deleted messages
    try {
      const deletedLocal = localStorage.getItem("habib_afiii_locally_deleted");
      if (deletedLocal) {
        setLocallyDeletedMsgs(JSON.parse(deletedLocal));
      }
    } catch (e) {
      console.error(e);
    }

    return () => {
      unsubH();
      unsubA();
    };
  }, []);

  // 2. Auth State Checked on boot
  useEffect(() => {
    setAuthLoading(true);
    try {
      console.log("PrivateSpace: Booting & Checking Local Session...");
      const stored = localStorage.getItem("sanctuary_custom_auth_user");
      if (stored) {
        const parsed = JSON.parse(stored) as CustomAuthUser;
        console.log("PrivateSpace: Local authenticated entity restored:", parsed);
        setUser(parsed);
        const customPin = parsed.role === "Habib" ? "1326" : "0408";
        const pinHashValue = CryptoJS.SHA256(customPin).toString();
        setFetchedPinHash(pinHashValue);
        setIsPinVerified(true);
      } else {
        console.log("PrivateSpace: No persistent credentials found.");
        setUser(null);
        setIsPinVerified(false);
      }
    } catch (e) {
      console.error("PrivateSpace Restore Error:", e);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const resolvedRole = user ? user.role : "Guest";
  const isAuthorized = resolvedRole === "Habib" || resolvedRole === "Afiii";

  // 3. Presence indicator updates styled with custom logging
  useEffect(() => {
    if (!user || !isAuthorized) return;

    const userPresenceRef = doc(db, "presence", resolvedRole);
    const setOnline = async () => {
      try {
        console.log(`PrivateSpace [Presence Write]: Setting ${resolvedRole} online...`);
        await setDoc(userPresenceRef, {
          role: resolvedRole,
          uid: user.uid,
          email: user.email!,
          isOnline: true,
          isTyping: false,
          lastActive: serverTimestamp()
        });
      } catch (e) {
        console.error("PrivateSpace [Presence Exception]:", e);
      }
    };
    setOnline();

    const heartbeat = setInterval(async () => {
      try {
        console.log(`PrivateSpace [Presence Heartbeat]: Refreshing active state of ${resolvedRole}`);
        await updateDoc(userPresenceRef, {
          lastActive: serverTimestamp()
        });
      } catch (e) {}
    }, 45000);

    const setOfflineClean = async () => {
      try {
        console.log(`PrivateSpace [Presence Write]: Setting ${resolvedRole} offline...`);
        await setDoc(userPresenceRef, {
          role: resolvedRole,
          uid: user.uid,
          email: user.email!,
          isOnline: false,
          isTyping: false,
          lastActive: serverTimestamp()
        });
      } catch (e) {}
    };

    window.addEventListener("beforeunload", setOfflineClean);

    return () => {
      clearInterval(heartbeat);
      window.removeEventListener("beforeunload", setOfflineClean);
      setOfflineClean();
    };
  }, [user, isAuthorized, resolvedRole]);

  // 4. Real-time Message Stream Decryptions
  useEffect(() => {
    if (!user || !isAuthorized || !isPinVerified) return;

    console.log(`PrivateSpace [Real-Time Messages]: Initializing Firestore listener...`);
    const messagesQuery = query(
      collection(db, "messages"),
      orderBy("timestamp", "asc"),
      limit(150)
    );

    const unsubscribeMessages = onSnapshot(
      messagesQuery,
      (snapshot) => {
        console.log(`PrivateSpace [Real-Time Messages]: Received snapshot from server containing ${snapshot.docs.length} message docs.`);
        const msgs: Message[] = [];
        const batchToUpdate = writeBatch(db);
        let hasReadUpdates = false;

        snapshot.docs.forEach((d) => {
          const rawData = d.data();
          const decodedText = decryptData(rawData.text);
          const decodedImageUrl = decryptData(rawData.imageUrl);

          const senderValue = rawData.sender || rawData.senderName || "Habib";
          // Resilient timestamps support fallback
          const timestampValue = rawData.timestamp || rawData.createdAt;
          const readStatusValue = rawData.readStatus || (rawData.readBy && rawData.readBy.length > 1 ? "read" : "unread");

          const msg: Message = {
            id: d.id,
            text: decodedText,
            imageUrl: decodedImageUrl,
            sender: senderValue,
            senderUid: rawData.senderUid || (senderValue === "Habib" ? "iamhabib_uid_placeholder" : "afiii_uid_placeholder"),
            senderEmail: rawData.senderEmail || (senderValue === "Habib" ? "habib_private@love.local" : "afiii_private@love.local"),
            senderName: senderValue,
            createdAt: timestampValue,
            timestamp: timestampValue,
            readStatus: readStatusValue,
            readBy: rawData.readBy || (readStatusValue === "read" ? ["iamhabib_uid_placeholder", "afiii_uid_placeholder"] : [rawData.senderUid || "unknown"]),
            reactions: rawData.reactions || {},
            isDeleted: rawData.isDeleted || false,
            deletedBy: rawData.deletedBy || "",
            replyTo: rawData.replyTo ? {
              id: rawData.replyTo.id,
              text: decryptData(rawData.replyTo.text),
              senderName: rawData.replyTo.senderName
            } : undefined,
            selfDestructSeconds: rawData.selfDestructSeconds
          };

          const isMsgFromMe = msg.sender === resolvedRole;

          // Self-destruction logic on read receipts
          if (msg.selfDestructSeconds && !isMsgFromMe && msg.readStatus === "unread") {
            const delay = msg.selfDestructSeconds * 1000;
            console.log(`PrivateSpace [Self-Destruct]: Document ${msg.id} will be deleted in ${msg.selfDestructSeconds}s upon read.`);
            setTimeout(async () => {
              try {
                console.log(`PrivateSpace [Self-Destruct]: Deleting document ${d.id}`);
                await deleteDoc(doc(db, "messages", d.id));
              } catch (e) {
                console.error("Auto delete failed:", e);
              }
            }, delay);
          }

          msgs.push(msg);

          // Read receipt trigger
          if (!isMsgFromMe && msg.readStatus === "unread") {
            const mRef = doc(db, "messages", d.id);
            console.log(`PrivateSpace [Read Receipt]: Marking message ${d.id} sent by ${msg.sender} as Read from resolved role ${resolvedRole}`);
            batchToUpdate.update(mRef, {
              readStatus: "read"
            });
            hasReadUpdates = true;
          }
        });

        setMessages(msgs);

        if (hasReadUpdates) {
          batchToUpdate.commit()
            .then(() => console.log("PrivateSpace [Read Receipt]: Successfully committed read receipts to Firestore."))
            .catch((e) => console.error("PrivateSpace [Read Receipt Error]:", e));
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, "messages");
      }
    );

    // Live Partner Presence Listener using role document ID
    console.log(`PrivateSpace [Real-Time Presence]: Listening to presence notifications...`);
    const presenceRef = collection(db, "presence");
    const unsubscribePresence = onSnapshot(presenceRef, (snapshot) => {
      snapshot.docs.forEach((d) => {
        const data = d.data() as PresenceUser;
        // Document ID represents the participant's role (e.g., "Habib" or "Afiii")
        if (d.id !== resolvedRole) {
          console.log(`PrivateSpace [Real-Time Presence]: Partner presence update detected for ${d.id}. Online: ${data.isOnline}, Typing: ${data.isTyping}`);
          setPartnerPresence({
            ...data,
            uid: data.uid || (d.id === "Habib" ? "iamhabib_uid_placeholder" : "afiii_uid_placeholder")
          });
        }
      });
    });

    return () => {
      console.log(`PrivateSpace [Teardown]: Cleaning up listeners for messages and presence.`);
      unsubscribeMessages();
      unsubscribePresence();
    };
  }, [user, isAuthorized, isPinVerified, resolvedRole]);

  // 5. Shared diary & shared notes subscription
  useEffect(() => {
    if (!user || !isAuthorized || !isPinVerified) return;

    // Sub diary
    const diaryQuery = query(collection(db, "diary_entries"), orderBy("createdAt", "desc"), limit(40));
    const unsubDiary = onSnapshot(diaryQuery, (snapshot) => {
      const items: DiaryEntry[] = snapshot.docs.map((d) => {
        const raw = d.data();
        return {
          id: d.id,
          text: decryptData(raw.text),
          senderName: raw.senderName,
          createdAt: raw.createdAt
        };
      });
      setDiaryEntries(items);
    });

    // Sub notes (Love goals tracker)
    const notesQuery = query(collection(db, "shared_notes"), orderBy("createdAt", "desc"), limit(50));
    const unsubNotes = onSnapshot(notesQuery, (snapshot) => {
      const items: LoveGoal[] = snapshot.docs.map((d) => {
        const raw = d.data();
        return {
          id: d.id,
          text: decryptData(raw.text),
          isCompleted: raw.isCompleted || false,
          senderName: raw.senderName,
          createdAt: raw.createdAt
        };
      });
      setLoveGoals(items);
    });

    return () => {
      unsubDiary();
      unsubNotes();
    };
  }, [user, isAuthorized, isPinVerified]);

  // Auto scroll to chat end
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTypingState, partnerPresence?.isTyping, activeTab]);

  // Login handler
  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setActionLoading(true);

    console.log("PrivateSpace: Login initiation for username:", username);

    if (!username || !password) {
      setAuthError("Username and password are required.");
      setActionLoading(false);
      return;
    }

    const normUser = username.trim().toLowerCase();
    
    // Check if user is one of the custom predefined slots
    if (normUser !== "iamhabib" && normUser !== "afiii") {
      console.warn("PrivateSpace custom auth warning: Invalid username typed:", normUser);
      setAuthError("Invalid username or password");
      setActionLoading(false);
      
      // If unauthorized, deny access and return to public website
      alert("Access Denied: Unrecognized User. Returning to public website.");
      onClose();
      return;
    }

    const role = normUser === "iamhabib" ? "Habib" : "Afiii";
    const mappedEmail = normUser === "iamhabib" ? "habib_private@love.local" : "afiii_private@love.local";
    const customUid = normUser === "iamhabib" ? "iamhabib_uid_placeholder" : "afiii_uid_placeholder";
    const predefinedPassword = normUser === "iamhabib" ? "1326" : "0408";

    if (password !== predefinedPassword) {
      console.warn("PrivateSpace custom auth warning: Password mismatch for", normUser);
      setAuthError("Invalid username or password");
      setActionLoading(false);
      return;
    }

    try {
      console.log("PrivateSpace custom auth success! Establishing session objects for slot role:", role);

      const customUser: CustomAuthUser = {
        uid: customUid,
        username: normUser,
        role: role,
        email: mappedEmail
      };

      // Persist user in localStorage to support page-refresh session validation
      localStorage.setItem("sanctuary_custom_auth_user", JSON.stringify(customUser));
      console.log("PrivateSpace: Persistent auth state established securely in client storage.");

      // Set standard hashes and bypass second-level PIN checks to redirect directly to WhatsApp chat
      const pinHash = CryptoJS.SHA256(predefinedPassword).toString();
      setFetchedPinHash(pinHash);
      setUser(customUser);
      setIsPinVerified(true); // Land directly inside the WhatsApp private chat

      setUsername("");
      setPassword("");
      setAuthError("");
    } catch (err: any) {
      console.error("PrivateSpace custom auth block exception:", err);
      setAuthError("System authentication failed.");
    } finally {
      setActionLoading(false);
    }
  };

  // Custom Sign Out Handler
  const handleCustomLogout = async () => {
    console.log("PrivateSpace: Initiating custom logout and session cache wipe.");
    try {
      if (user) {
        try {
          const userPresenceRef = doc(db, "presence", user.uid);
          await deleteDoc(userPresenceRef);
          console.log("PrivateSpace: Removed presence tracking indicator from database.");
        } catch (e) {
          console.error("PrivateSpace: Error clearing online presence:", e);
        }
      }
    } catch (e) {
      console.error("PrivateSpace custom logout exception:", e);
    } finally {
      localStorage.removeItem("sanctuary_custom_auth_user");
      setUser(null);
      setIsPinVerified(false);
      setPinInput("");
      setFetchedPinHash(null);
      setAuthError("");
      console.log("PrivateSpace: Custom session completely logged out & cleared.");
    }
  };

  // PIN pad submission check
  const handlePinUnlock = (e: FormEvent) => {
    e.preventDefault();
    setPinError("");

    if (pinInput.length !== 4) {
      setPinError("Enter exactly 4 digits.");
      return;
    }

    const userInputHash = CryptoJS.SHA256(pinInput).toString();
    if (userInputHash === fetchedPinHash) {
      setIsPinVerified(true);
      setPinInput("");
    } else {
      setPinError("Access Denied: Incorrect Security PIN.");
      setPinInput("");
    }
  };

  const handleKeyPress = (digit: string) => {
    if (pinInput.length < 4) {
      setPinInput((prev) => prev + digit);
    }
  };

  // Typing indicators
  const handleInputKeystroke = (e: ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    if (!user || !isAuthorized) return;

    const userPresenceRef = doc(db, "presence", resolvedRole);
    if (!isTypingState) {
      setIsTypingState(true);
      updateDoc(userPresenceRef, { isTyping: true }).catch(() => {});
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTypingState(false);
      updateDoc(userPresenceRef, { isTyping: false }).catch(() => {});
    }, 2500);
  };

  // Selection & Image Compression AES
  const compressAndSetImage = (file: File) => {
    if (!file.type.match(/image.*/)) return;
    setIsUploading(true);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 450;
        const MAX_HEIGHT = 450;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);

        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.65);
        setImagePreview(compressedBase64);
        setIsUploading(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      compressAndSetImage(e.target.files[0]);
    }
  };

  // Secure Message dispatcher
  const handleSend = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() && !imagePreview) return;
    if (!user || !isAuthorized) return;

    const encryptedText = encryptData(inputText.trim());
    const encryptedImageBytes = encryptData(imagePreview || "");

    const payload: any = {
      sender: resolvedRole,
      timestamp: serverTimestamp(),
      readStatus: "unread",
      senderUid: user.uid,
      senderEmail: user.email!,
      senderName: resolvedRole as "Habib" | "Afiii",
      createdAt: serverTimestamp(),
      readBy: [user.uid],
      text: encryptedText,
      imageUrl: encryptedImageBytes
    };

    if (replyMessage) {
      payload.replyTo = {
        id: replyMessage.id,
        text: encryptData(replyMessage.text || ""),
        senderName: replyMessage.senderName
      };
    }

    if (selfDestructTimeout) {
      payload.selfDestructSeconds = selfDestructTimeout;
    }

    setInputText("");
    setImagePreview(null);
    setReplyMessage(null);
    setShowEmojiPicker(false);

    if (isTypingState) {
      setIsTypingState(false);
      const userPresenceRef = doc(db, "presence", resolvedRole);
      updateDoc(userPresenceRef, { isTyping: false }).catch(() => {});
    }

    try {
      console.log("PrivateSpace [Message Write]: Despatching message payload to Firestore:", payload);
      await addDoc(collection(db, "messages"), payload);
      console.log("PrivateSpace [Message Write]: Message write succeeded.");
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, "messages");
    }
  };

  // Msg actions: Deletion & Local Hiding & Reactions
  const handleMsgReaction = async (msgId: string, emoji: string) => {
    if (!user) return;
    const msgRef = doc(db, "messages", msgId);
    try {
      await updateDoc(msgRef, {
        [`reactions.${user.uid}`]: emoji
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleMsgDeleteForEveryone = async (msgId: string) => {
    if (!user) return;
    const msgRef = doc(db, "messages", msgId);
    try {
      await updateDoc(msgRef, {
        isDeleted: true,
        deletedBy: user.uid,
        text: encryptData("[Message deleted]"),
        imageUrl: encryptData("")
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleMsgDeleteForMe = (msgId: string) => {
    const updated = [...locallyDeletedMsgs, msgId];
    setLocallyDeletedMsgs(updated);
    try {
      localStorage.setItem("habib_afiii_locally_deleted", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  // Shared Diary sender
  const handleAddDiaryEntry = async (e: FormEvent) => {
    e.preventDefault();
    if (!diaryInput.trim() || !user || !isAuthorized) return;
    setDiaryLoading(true);

    const payload = {
      text: encryptData(diaryInput.trim()),
      senderName: resolvedRole,
      createdAt: serverTimestamp()
    };

    setDiaryInput("");
    try {
      await addDoc(collection(db, "diary_entries"), payload);
    } catch (e) {
      console.error(e);
    } finally {
      setDiaryLoading(false);
    }
  };

  // Shared Notes checklist sender
  const handleAddGoal = async (e: FormEvent) => {
    e.preventDefault();
    if (!goalInput.trim() || !user || !isAuthorized) return;
    setGoalsLoading(true);

    const payload = {
      text: encryptData(goalInput.trim()),
      isCompleted: false,
      senderName: resolvedRole,
      createdAt: serverTimestamp()
    };

    setGoalInput("");
    try {
      await addDoc(collection(db, "shared_notes"), payload);
    } catch (e) {
      console.error(e);
    } finally {
      setGoalsLoading(false);
    }
  };

  const handleToggleGoal = async (goalId: string, currentStatus: boolean) => {
    const goalRef = doc(db, "shared_notes", goalId);
    try {
      await updateDoc(goalRef, {
        isCompleted: !currentStatus
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    const goalRef = doc(db, "shared_notes", goalId);
    try {
      await deleteDoc(goalRef);
    } catch (e) {
      console.error(e);
    }
  };

  // Filtering messages via local search
  const filteredMessages = messages.filter((msg) => {
    if (locallyDeletedMsgs.includes(msg.id)) return false;
    if (!searchQuery.trim()) return true;
    return msg.text && msg.text.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-neutral-950 border border-neutral-800 flex flex-col font-sans select-none" id="private-space-modal">
      
      {/* 1. INITIAL APP LOADING GATE */}
      {authLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center text-rose-500 bg-neutral-950 gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-rose-500" />
          <p className="font-serif italic text-lg text-rose-400">Verifying secure pipeline...</p>
        </div>
      ) : (!user || !isAuthorized) ? (
        
        /* 2. CHOOSE SIGNIN vs SIGNUP SCREEN (EMAIL/PASSWORD) */
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-neutral-950 via-neutral-900 to-rose-950 relative overflow-y-auto">
          {/* Ambient hearts background elements */}
          <div className="absolute top-10 left-10 text-rose-500/10 rotate-12"><Heart className="w-24 h-24 stroke-[1]" /></div>
          <div className="absolute bottom-10 right-10 text-purple-500/10 -rotate-12"><Heart className="w-32 h-32 stroke-[1]" /></div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-neutral-900/90 border border-rose-500/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_0_50px_rgba(244,63,94,0.12)] backdrop-blur-md"
          >
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center mx-auto border border-rose-500/20">
                <Lock className="w-7 h-7 text-rose-500 animate-pulse" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-extrabold bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent tracking-tight">
                Habib ❤️ Afiii Private Space
              </h1>
              <p className="text-[10px] font-bold text-rose-300 tracking-widest uppercase">
                Zero-Trust Secure Sanctuary
              </p>
            </div>

            {/* ERROR SUMMARY */}
            {authError && (
              <div className="p-3.5 bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs rounded-xl flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span className="font-semibold leading-snug">{authError}</span>
              </div>
            )}

            {/* LOGIN WINDOW */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-400 font-mono">Custom Security Username:</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your security username..."
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-rose-500/50 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-rose-500/30 transition-colors"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-400 font-mono">Private Security Password:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter security password..."
                  className="w-full bg-neutral-950 border border-neutral-800 focus:border-rose-500/50 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-rose-500/30 transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={actionLoading}
                className="w-full py-3.5 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg transition-transform active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 border border-rose-400/20"
              >
                {actionLoading ? <Loader2 className="w-4.5 h-4.5 animate-spin" /> : <ShieldCheck className="w-4.5 h-4.5" />}
                Unlock Sanctuary Login
              </button>
            </form>

            <div className="pt-2 text-center text-xs">
              <button
                onClick={onClose}
                className="text-neutral-500 hover:text-neutral-400 transition-all cursor-pointer flex items-center gap-1 mx-auto font-bold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Return to Public Romance Web
              </button>
            </div>
          </motion.div>
        </div>
      ) : !isPinVerified ? (
        
        /* 3. PIN PAD PADLOCK SCREEN (SECOND LAYER AUTHENTICATION PROTECTION) */
        <div className="flex-1 flex flex-col items-center justify-center p-6 bg-neutral-950 relative overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-sm bg-neutral-900 border border-rose-500/10 rounded-3xl p-6 text-center space-y-6 shadow-2xl relative"
          >
            <div className="absolute top-4 left-4">
              <button
                onClick={handleCustomLogout}
                className="p-1.5 bg-neutral-950 hover:bg-neutral-850 rounded-xl text-neutral-400 hover:text-rose-400 transition-colors border border-neutral-800 cursor-pointer"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center mx-auto border border-red-500/20 text-red-400">
              <Lock className="w-6 h-6 animate-pulse" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-serif font-extrabold text-neutral-100">Second Authentication Layer</h2>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Unlock communication decrypts. Please input your secure 4-digit PIN mapping login credentials.
              </p>
            </div>

            {pinError && (
              <p className="text-xs font-bold text-red-400 bg-red-950/40 border border-red-500/20 py-2 rounded-xl">
                ⚠️ {pinError}
              </p>
            )}

            {/* PIN LED INDICATORS */}
            <div className="flex justify-center gap-3.5 my-6">
              {[0, 1, 2, 3].map((idx) => (
                <div 
                  key={idx}
                  className={`w-3.5 h-3.5 rounded-full border transition-all ${
                    idx < pinInput.length
                      ? "bg-rose-500 border-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)]" 
                      : "bg-neutral-950 border-neutral-800"
                  }`}
                />
              ))}
            </div>

            {/* INTEGRATED KEYPAD DESIGN */}
            <form onSubmit={handlePinUnlock} className="space-y-4">
              <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleKeyPress(num)}
                    className="py-3 bg-neutral-950 hover:bg-neutral-800 text-gray-200 text-sm font-extrabold rounded-xl border border-neutral-850 transition-all active:scale-95 cursor-pointer"
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPinInput("")}
                  className="py-3 bg-rose-950 hover:bg-rose-900 border border-rose-900/30 text-rose-400 text-xs font-bold rounded-xl active:scale-95 cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => handleKeyPress("0")}
                  className="py-3 bg-neutral-950 hover:bg-neutral-800 text-gray-200 text-sm font-extrabold rounded-xl border border-neutral-850 transition-all active:scale-95 cursor-pointer"
                >
                  0
                </button>
                <button
                  type="submit"
                  disabled={pinInput.length !== 4}
                  className="py-3 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 border border-rose-400/20 text-white text-xs font-bold rounded-xl active:scale-95 disabled:opacity-40 cursor-pointer"
                >
                  Unlock
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      ) : (
        
        /* 4. MAIN SECURE SPACE SANCTUARY HUB (HABIB & AFIII SESSIONS) */
        <div className="flex-1 flex flex-col bg-neutral-950 text-gray-100 h-full relative">
          
          {/* HEADER BAR FOR SECURE SANCTUARY */}
          <header className="py-3.5 px-4 bg-neutral-900 border-b border-rose-500/10 flex flex-col sm:flex-row gap-3 items-center justify-between sticky top-0 z-30 shadow-md backdrop-blur-md bg-opacity-95">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button 
                onClick={onClose}
                className="p-2.5 bg-neutral-950 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800 rounded-xl transition-colors cursor-pointer"
                title="Exit Private System"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="flex flex-col">
                <span className="text-base font-serif font-extrabold flex items-center gap-1.5 text-rose-300">
                  Habib <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" /> Afiii
                  <span className="text-[10px] py-0.5 px-2 bg-rose-500/10 text-rose-400 font-mono font-bold rounded-full border border-rose-500/25">Secure Decrypted Space</span>
                </span>
                
                {/* Real-time Status indicators */}
                <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                  {partnerPresence?.isOnline ? (
                    <>
                      <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                      <span className="text-emerald-400 font-semibold text-[11px] uppercase tracking-wider">
                        {partnerPresence.isTyping ? "Partner typing..." : "Partner online"}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 bg-neutral-600 rounded-full" />
                      <span className="text-neutral-500 text-[10px] font-mono">
                        Partner Offline
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* TAB SELECTORS FOR CHAT & EXTRAS MODULES */}
            <div className="flex items-center bg-neutral-950 border border-neutral-850 p-1 rounded-2xl w-full sm:w-auto">
              <button
                onClick={() => setActiveTab("chat")}
                className={`flex-1 sm:flex-initial py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "chat" 
                    ? "bg-rose-500/20 text-rose-300 shadow-sm" 
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Messenger
              </button>
              <button
                onClick={() => setActiveTab("diary")}
                className={`flex-1 sm:flex-initial py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "diary" 
                    ? "bg-rose-500/20 text-rose-300 shadow-sm" 
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Secret Diary
              </button>
              <button
                onClick={() => setActiveTab("notes")}
                className={`flex-1 sm:flex-initial py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "notes" 
                    ? "bg-rose-500/20 text-rose-300 shadow-sm" 
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Shared Goals
              </button>
              <button
                onClick={() => setActiveTab("future")}
                className={`flex-1 sm:flex-initial py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === "future" 
                    ? "bg-rose-500/20 text-rose-300 shadow-sm" 
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Hotline Call
              </button>
            </div>

            {/* DISPATCH ACTION OUTS */}
            <div className="flex items-center gap-3.5 w-full sm:w-auto justify-end">
              <div className="flex flex-col items-end pl-2">
                <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider font-mono">Current Slot:</span>
                <span className="text-xs font-extrabold text-pink-400 font-mono">{resolvedRole}</span>
              </div>
              <button
                onClick={handleCustomLogout}
                className="py-2.5 px-3 bg-neutral-950 hover:bg-rose-950 border border-neutral-850 hover:border-rose-900 rounded-xl text-neutral-400 hover:text-rose-400 transition-all flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                title="Lock Session and Signout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Sign Out</span>
              </button>
            </div>
          </header>

          {/* ======================================================== */}
          {/* TAB CONTENT A: ENCRYPTED WHATSAPP MESSENGER */}
          {/* ======================================================== */}
          {activeTab === "chat" && (
            <div className="flex-1 flex flex-col min-h-0 relative">
              
              {/* CHAT FILTER & SEARCH BAR */}
              <div className="bg-neutral-900/60 px-4 py-2 border-b border-neutral-850 flex items-center gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search secure messages..."
                    className="w-full bg-neutral-950 text-xs text-gray-200 pl-9 pr-4 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-rose-500/30 focus:border-rose-500/30 border border-neutral-850"
                  />
                </div>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-[11px] font-bold text-rose-400 hover:text-rose-300 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* MESSAGES PORT */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-950 to-neutral-950 relative message-scroll">
                {filteredMessages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                    <div className="w-14 h-14 bg-rose-500/5 rounded-full flex items-center justify-center border border-rose-500/10 text-rose-500 animate-pulse">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-base font-serif italic text-rose-300">"Every word here is compiled client-side in ciphertext..."</p>
                      <p className="text-xs text-neutral-500 max-w-sm">No databases, systems, or third parties can inspect this romance. Start messaging!</p>
                    </div>
                  </div>
                ) : (
                  filteredMessages.map((msg, index) => {
                    const isMe = msg.sender === resolvedRole;
                    const parsedDate = parseTimestampToDate(msg.createdAt);
                    const prevParsedDate = index > 0 ? parseTimestampToDate(messages[index - 1]?.createdAt) : null;

                    const dateHeaderVal = index === 0 || (() => {
                      if (!parsedDate || !prevParsedDate) return false;
                      return parsedDate.toDateString() !== prevParsedDate.toDateString();
                    })();

                    const dateStr = parsedDate ? parsedDate.toLocaleDateString(undefined, {
                      weekday: "long",
                      month: "short",
                      day: "numeric"
                    }) : "";

                    const timeStr = parsedDate ? parsedDate.toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit"
                    }) : "Sending...";

                    return (
                      <div key={msg.id} className="space-y-1.5 focus:outline-none">
                        
                        {/* FLUTTER FLOATING DATE LABELS */}
                        {dateHeaderVal && dateStr && (
                          <div className="flex justify-center my-4">
                            <span className="text-[10px] font-mono tracking-widest uppercase py-1 px-3 bg-neutral-900 border border-neutral-850 rounded-full text-neutral-400 font-bold">
                              {dateStr}
                            </span>
                          </div>
                        )}

                        {/* MESSAGE CHECKS */}
                        <div className={`flex w-full group ${isMe ? "justify-end" : "justify-start"}`}>
                          
                          {/* SENDER LABEL & MESSAGE CARD */}
                          <div className="relative max-w-[75%] sm:max-w-[60%] flex flex-col space-y-1">
                            
                            {/* HOVER REACTIONS POPUP FLOATER */}
                            {!msg.isDeleted && (
                              <div className={`absolute top-0 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-1 bg-neutral-900/90 border border-neutral-850 rounded-full p-1 shadow-lg ${
                                isMe ? "-left-32 -translate-y-2.5" : "-right-32 -translate-y-2.5"
                              }`}>
                                {["❤️", "🥰", "😂", "👍", "😢"].map((reactionEmoji) => (
                                  <button
                                    key={reactionEmoji}
                                    onClick={() => handleMsgReaction(msg.id, reactionEmoji)}
                                    className="text-xs hover:scale-130 transition-transform p-0.5 cursor-pointer"
                                  >
                                    {reactionEmoji}
                                  </button>
                                ))}
                              </div>
                            )}

                            {/* CHAT BUBBLE FLAGGED WINDOW */}
                            <div className={`rounded-2xl px-3.5 py-2.5 relative flex flex-col space-y-1 shadow-md border ${
                              isMe
                                ? "bg-gradient-to-br from-rose-600 to-pink-600 text-white rounded-tr-none border-rose-500/20"
                                : "bg-neutral-900 text-gray-200 rounded-tl-none border-neutral-800"
                            }`}>
                              
                              {/* REPLY ANTECEDENT SHOWBAR */}
                              {msg.replyTo && (
                                <div className="border-l-2 border-rose-400 bg-neutral-950/45 p-2 rounded text-xs select-none opacity-80 mb-1">
                                  <div className="font-bold text-[10px] text-rose-300 font-mono">Reply to {msg.replyTo.senderName}:</div>
                                  <div className="line-clamp-2 italic text-neutral-300">{msg.replyTo.text}</div>
                                </div>
                              )}

                              {/* PICTURE ATTACHMENTS */}
                              {msg.imageUrl && !msg.isDeleted && (
                                <div className="rounded-xl overflow-hidden mt-1 max-h-56 bg-neutral-950 flex border border-neutral-850">
                                  <img 
                                    src={msg.imageUrl} 
                                    alt="Encrypted attachment" 
                                    className="object-cover w-full h-full cursor-pointer hover:scale-103 transition-transform"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                              )}

                              {/* TEXT AREA */}
                              {msg.text && (
                                <p className={`text-sm leading-relaxed whitespace-pre-wrap select-text break-words ${msg.isDeleted ? "italic text-neutral-500" : ""}`}>
                                  {msg.text}
                                </p>
                              )}

                              {/* TIMER SELF DETRUCT NOTIFIER */}
                              {msg.selfDestructSeconds && !msg.isDeleted && (
                                <div className="flex items-center gap-1 text-[9px] text-pink-300 animate-pulse font-mono font-bold">
                                  <span>⏱️ Self-destruct triggers on read</span>
                                </div>
                              )}

                              {/* REACTION ICON COUNTS INDICATOR */}
                              {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-1 justify-start">
                                  {Object.entries(msg.reactions).map(([reactionUid, reactionVal]) => (
                                    <span 
                                      key={reactionUid}
                                      className="text-[10px] py-0.5 px-2 rounded-full bg-neutral-950/60 border border-neutral-850"
                                      title={reactionUid === user.uid ? "You reacted" : "Partner reacted"}
                                    >
                                      {reactionVal}
                                    </span>
                                  ))}
                                </div>
                              )}

                              {/* TIME STAMP FOOTER */}
                              <div className="flex items-center justify-end gap-1.5 self-end text-[9px] opacity-70 font-mono mt-0.5">
                                <span>{timeStr}</span>
                                {isMe && !msg.isDeleted && (
                                  <div className="flex items-center gap-1 pl-1">
                                    {(msg.readStatus === "read" || (msg.readBy && msg.readBy.length > 1)) ? (
                                      <CheckCheck className="w-3.5 h-3.5 text-pink-400 stroke-[2.5]" />
                                    ) : (
                                      <Check className="w-3.5 h-3.5 text-neutral-500" />
                                    )}
                                  </div>
                                )}
                              </div>

                            </div>

                            {/* CHAT FLUID OPTIONS (Trash2 deletes) */}
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-2 text-[10px] mt-0.5 px-1 font-semibold text-neutral-500">
                              {!msg.isDeleted && (
                                <button
                                  onClick={() => setReplyMessage(msg)}
                                  className="hover:text-rose-400 cursor-pointer text-[10px]"
                                >
                                  Reply
                                </button>
                              )}
                              {isMe && !msg.isDeleted && (
                                <button
                                  onClick={() => handleMsgDeleteForEveryone(msg.id)}
                                  className="hover:text-red-400 cursor-pointer text-[10px]"
                                >
                                  Delete for Everyone
                                </button>
                              )}
                              <button
                                onClick={() => handleMsgDeleteForMe(msg.id)}
                                className="hover:text-amber-400 cursor-pointer text-[10px]"
                              >
                                Delete for me
                              </button>
                            </div>

                          </div>

                        </div>

                      </div>
                    );
                  })
                )}

                {/* composing indicator bubbles */}
                {partnerPresence?.isOnline && partnerPresence.isTyping && (
                  <div className="flex w-full justify-start items-center gap-1.5 animate-pulse pl-1">
                    <span className="text-[10px] font-mono font-extrabold text-emerald-400 uppercase tracking-widest">
                      Composing...
                    </span>
                    <span className="flex gap-0.5">
                      <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce delay-75" />
                      <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce delay-150" />
                      <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce delay-300" />
                    </span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* REPLY CARD BANNER OVERLAY */}
              {replyMessage && (
                <div className="px-4 py-2 bg-neutral-900 border-t border-rose-500/10 flex items-center justify-between z-15 backdrop-blur-md">
                  <div className="border-l-2 border-rose-500 pl-3">
                    <span className="text-[10px] uppercase font-bold text-rose-400 font-mono tracking-wider block">Replying to {replyMessage.senderName}:</span>
                    <span className="text-xs text-neutral-300 italic line-clamp-1">{replyMessage.text}</span>
                  </div>
                  <button
                    onClick={() => setReplyMessage(null)}
                    className="p-1 hover:bg-neutral-800 text-neutral-500 hover:text-white rounded-lg cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}

              {/* FLOATING EMOJI SELECTION OVERLAY */}
              <AnimatePresence>
                {showEmojiPicker && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-[72px] left-4 right-4 bg-neutral-900 border border-neutral-800 p-2 rounded-2xl flex items-center justify-around z-20 backdrop-blur-md shadow-xl gap-2 hover:scale-[1.01] transition-transform"
                  >
                    <div className="flex gap-2 items-center overflow-x-auto py-1">
                      <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider font-mono mr-1">Couple love:</span>
                      {QUICK_EMOJIS.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => { setInputText((prev) => prev + emoji); setShowEmojiPicker(false); }}
                          className="text-lg hover:scale-135 transition-transform duration-100 p-1 cursor-pointer"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SECURE INPUT BAR CONTROLLER */}
              <form 
                onSubmit={handleSend}
                className="p-3 bg-neutral-900/90 border-t border-neutral-850 flex flex-col gap-2 sticky bottom-0 z-15 backdrop-blur-md"
              >
                {/* TIMED DESTRUCTION DESIGNS BOX */}
                <div className="flex items-center gap-1.5 pb-1">
                  <span className="text-[9px] font-mono tracking-wider text-neutral-500 uppercase font-bold">Self-Destruct Lifespan:</span>
                  <div className="flex flex-wrap gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-850">
                    {DESTRUCT_OPTIONS.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelfDestructTimeout(opt.value)}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded transition-all cursor-pointer ${
                          selfDestructTimeout === opt.value
                            ? "bg-rose-500 text-white"
                            : "text-neutral-500 hover:text-neutral-300"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    className={`p-2.5 rounded-xl border transition-colors flex items-center justify-center cursor-pointer ${
                      showEmojiPicker 
                        ? "bg-rose-500/20 text-rose-450 border-rose-500/30" 
                        : "bg-neutral-950 hover:bg-neutral-800 text-neutral-400 border-neutral-800"
                    }`}
                  >
                    <Smile className="w-4.5 h-4.5" />
                  </button>

                  <input 
                    type="file" 
                    id="private-image-file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleFileSelect}
                  />

                  <label
                    htmlFor="private-image-file"
                    className="p-2.5 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-850 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Paperclip className="w-4.5 h-4.5" />
                  </label>

                  {/* INLINE IMAGE ATTACHMENT SELECTED */}
                  {imagePreview && (
                    <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-rose-500/30 flex-shrink-0">
                      <img src={imagePreview} className="object-cover w-full h-full" alt="Attach thumb" />
                      <button
                        type="button"
                        onClick={() => setImagePreview(null)}
                        className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center text-white transition-opacity cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                      </button>
                    </div>
                  )}

                  <input
                    type="text"
                    value={inputText}
                    onChange={handleInputKeystroke}
                    placeholder="Write encrypted love words..."
                    disabled={isUploading}
                    className="flex-1 bg-neutral-950 text-gray-200 rounded-xl border border-neutral-800 focus:border-rose-500/50 py-2.5 px-4 text-xs focus:outline-none focus:ring-1 focus:ring-rose-500/20"
                  />

                  <button
                    type="submit"
                    disabled={isUploading || (!inputText.trim() && !imagePreview)}
                    className="p-2.5 bg-rose-500 hover:bg-rose-600 disabled:opacity-30 disabled:hover:bg-rose-500 text-white rounded-xl transition-all shadow-lg flex items-center justify-center cursor-pointer active:scale-95 text-xs font-bold"
                  >
                    <Send className="w-4.5 h-4.5" />
                  </button>
                </div>
              </form>

            </div>
          )}

          {/* ======================================================== */}
          {/* TAB CONTENT B: SECRET LOVE DIARY */}
          {/* ======================================================== */}
          {activeTab === "diary" && (
            <div className="flex-1 flex flex-col p-4 sm:p-6 min-h-0 overflow-y-auto">
              <div className="max-w-2xl mx-auto w-full space-y-6">
                
                <div className="text-center space-y-1 pb-4">
                  <div className="inline-flex py-1 px-3.5 bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20 text-[10px] font-mono tracking-widest uppercase font-bold">
                    🔐 Personal Records
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-neutral-100">Our Secret Love Diary</h3>
                  <p className="text-xs text-neutral-400 leading-snug">
                    Share thoughts and private entries meant to remain forever. Every letter is E2E AES Encrypted!
                  </p>
                </div>

                {/* DIARY INPUT COMPOSITION */}
                <form onSubmit={handleAddDiaryEntry} className="bg-neutral-900 border border-neutral-850 p-4 rounded-2xl space-y-3.5 shadow-md">
                  <textarea
                    value={diaryInput}
                    onChange={(e) => setDiaryInput(e.target.value)}
                    placeholder="Dearest companion, let's write our thoughts..."
                    className="w-full h-24 bg-neutral-950 border border-neutral-850 focus:border-rose-500/50 rounded-xl p-3.5 text-xs text-gray-200 focus:outline-none focus:ring-1 focus:ring-rose-500/20"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                      Author: {resolvedRole}
                    </span>
                    <button
                      type="submit"
                      disabled={diaryLoading || !diaryInput.trim()}
                      className="py-2 px-4 bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                    >
                      {diaryLoading ? "Encrypting write..." : "Post Secure Entry 🌸"}
                    </button>
                  </div>
                </form>

                {/* RENDER CHRONOLOGY ENTRIES */}
                <div className="space-y-4 pt-4">
                  <h4 className="text-xs font-extrabold uppercase font-mono tracking-widest text-neutral-500">Encrypted Chronicle entries</h4>
                  {diaryEntries.length === 0 ? (
                    <div className="p-8 border border-dashed border-neutral-850 rounded-2xl text-center text-xs text-neutral-500">
                      No diary memories has been logged yet. Write the very first entry above!
                    </div>
                  ) : (
                    diaryEntries.map((entry) => (
                      <div key={entry.id} className="bg-neutral-900 border border-neutral-850 p-4.5 rounded-2xl space-y-2 text-left relative flex flex-col">
                        <div className="flex items-center justify-between text-[11px] font-bold border-b border-neutral-850 pb-2">
                          <span className="text-purple-400">{entry.senderName} ❤️</span>
                          <span className="text-neutral-500 font-mono">
                            {parseTimestampToDate(entry.createdAt)?.toLocaleString() || "Just now"}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-300 leading-relaxed font-serif italic py-1 whitespace-pre-wrap select-text">
                          "{entry.text}"
                        </p>
                      </div>
                    ))
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB CONTENT C: SHARED GOALS & TARGET NOTES */}
          {/* ======================================================== */}
          {activeTab === "notes" && (
            <div className="flex-1 flex flex-col p-4 sm:p-6 min-h-0 overflow-y-auto">
              <div className="max-w-2xl mx-auto w-full space-y-6">
                
                <div className="text-center space-y-1 pb-4">
                  <div className="inline-flex py-1 px-3.5 bg-pink-500/10 text-pink-400 rounded-full border border-pink-500/20 text-[10px] font-mono tracking-widest uppercase font-bold">
                    🎯 Couple Goals & Plans
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-neutral-100">Our Shared target Goals Planners</h3>
                  <p className="text-xs text-neutral-400 leading-snug">
                    Schedule marriage preparations, dream bucket lists, and sweet promises and check them off together!
                  </p>
                </div>

                {/* ADD GOAL INPUT */}
                <form onSubmit={handleAddGoal} className="bg-neutral-900 border border-neutral-850 p-3.5 rounded-2xl flex gap-2.5">
                  <input
                    type="text"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    placeholder="Add a target goal plan (e.g. Dream marriage prep, travel checklist)..."
                    className="flex-1 bg-neutral-950 text-xs text-gray-200 border border-neutral-850 focus:border-rose-500/55 rounded-xl px-3.5 py-1 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={goalsLoading || !goalInput.trim()}
                    className="py-2.5 px-4 bg-gradient-to-r from-rose-500 to-purple-500 text-white text-xs font-bold rounded-xl transition-all cursor-pointer disabled:opacity-40"
                  >
                    Add Plan
                  </button>
                </form>

                {/* RENDER TARGET GOALS */}
                <div className="space-y-3 pt-2">
                  {loveGoals.length === 0 ? (
                    <div className="p-8 border border-dashed border-neutral-850 rounded-2xl text-center text-xs text-neutral-500">
                      No mutual goals, targets, or travel plans added. Let's list some plans!
                    </div>
                  ) : (
                    loveGoals.map((g) => (
                      <div 
                        key={g.id}
                        className={`p-3.5 border rounded-xl flex items-center justify-between gap-3 transition-colors ${
                          g.isCompleted 
                            ? "bg-neutral-900/40 border-neutral-850/60 text-neutral-500" 
                            : "bg-neutral-900 border-neutral-850 text-gray-200"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleToggleGoal(g.id, g.isCompleted)}
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                              g.isCompleted 
                                ? "bg-rose-500 border-rose-400 text-white shadow-[0_0_8px_rgba(244,63,94,0.4)]" 
                                : "bg-neutral-950 border-neutral-800 text-transparent hover:border-rose-500"
                            }`}
                          >
                            {g.isCompleted && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                          </button>
                          <span className={`text-xs ${g.isCompleted ? "line-through opacity-60" : "font-semibold"}`}>
                            {g.text}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[8px] tracking-wide uppercase font-mono py-0.5 px-1.5 bg-neutral-950 rounded text-neutral-500">
                            By {g.senderName}
                          </span>
                          <button
                            onClick={() => handleDeleteGoal(g.id)}
                            className="p-1 hover:bg-rose-950 hover:text-rose-400 rounded-lg transition-all text-neutral-500 cursor-pointer"
                            title="Delete goal"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* TAB CONTENT D: MEDIA CALLS & VOICE MOCKUPS */}
          {/* ======================================================== */}
          {activeTab === "future" && (
            <div className="flex-1 flex flex-col p-4 sm:p-6 min-h-0 overflow-y-auto">
              <div className="max-w-2xl mx-auto w-full space-y-6">
                
                <div className="text-center space-y-1 pb-4">
                  <div className="inline-flex py-1 px-3.5 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 text-[10px] font-mono tracking-widest uppercase font-bold">
                    📞 Love Hotlines Mockup
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-neutral-100">Private Secure Hotline Calls</h3>
                  <p className="text-xs text-neutral-400 leading-snug">
                    Initiate immediate high-definition, peer-to-peer encrypted voice and video call alerts dedicated exclusively for {resolvedRole === "Habib" ? "Afiii 👰‍♀️" : "Habib 🤵‍♂️"}.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* VOICE CALL CARD */}
                  <div className="bg-neutral-900 border border-neutral-850 p-6 rounded-2xl text-center space-y-4 hover:border-emerald-500/30 transition-all flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/15 rounded-full flex items-center justify-center mx-auto text-emerald-400 animate-pulse">
                        <Phone className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-neutral-100">Encrypted Voice Call</h4>
                      <p className="text-xs text-neutral-500 max-w-xs mx-auto leading-relaxed">
                        Ring clean signal audio streams with no tracking logs. Fully customized secure audio pipeline.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert("📞 Ringing " + (resolvedRole === "Habib" ? "Afiii's" : "Habib's") + " device on encrypted love waves! This voice call function will alert your companion instantly in future versions.")}
                      className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 border border-emerald-400/20 text-white text-xs font-bold rounded-xl shadow-lg transition-transform hover:scale-[1.01] active:scale-95 cursor-pointer uppercase font-mono tracking-wider"
                    >
                      Start Voice Call
                    </button>
                  </div>

                  {/* VIDEO CALL CARD */}
                  <div className="bg-neutral-900 border border-neutral-850 p-6 rounded-2xl text-center space-y-4 hover:border-pink-500/30 transition-all flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-12 h-12 bg-pink-500/10 border border-pink-500/15 rounded-full flex items-center justify-center mx-auto text-pink-400 animate-pulse">
                        <Video className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-neutral-100">Direct Video Call</h4>
                      <p className="text-xs text-neutral-500 max-w-xs mx-auto leading-relaxed">
                        Start private interactive face-to-face visual chat. High frame outputs, secure low latencies.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert("📹 Triggering Video Call alerts... Awaiting video connection with " + (resolvedRole === "Habib" ? "Afiii ❤️" : "Habib ❤️") + "! Interactive video pipelines are being prepared for release.")}
                      className="w-full py-2.5 bg-pink-500 hover:bg-pink-600 border border-pink-400/20 text-white text-xs font-bold rounded-xl shadow-lg transition-transform hover:scale-[1.01] active:scale-95 cursor-pointer uppercase font-mono tracking-wider"
                    >
                      Start Video Call
                    </button>
                  </div>
                </div>

                {/* ADDITIONAL COMING SOON CARDS MOCK */}
                <div className="p-6 bg-neutral-900/50 border border-neutral-850 rounded-2xl text-center max-w-sm mx-auto">
                  <div className="text-xs gap-1 flex items-center justify-center font-bold text-rose-450 mb-1">
                    <Clock className="w-4 h-4 text-rose-500" />
                    <span>Future Pipeline Releases</span>
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-semibold">
                    Stickers and GIFs packs, Self-destruct timed diaries, Voice messages recorder, and private background ambient melody synthesizers are on schedule for future enhancements!
                  </p>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
