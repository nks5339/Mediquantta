# MEDIQUANTTA E-Commerce - Execution Guide

## 📋 Available Helper Files

I've created several helper files to make running the application easier:

### 1. **setup.bat** ⚙️
**Purpose**: First-time setup and installation
**When to use**: Only run this ONCE before first use
**What it does**:
- Installs backend dependencies (npm install)
- Installs frontend dependencies (npm install)
- Checks MongoDB service status
- Seeds database with 12 medicine products

**How to run**:
```
Double-click: setup.bat
```
OR
```
setup.bat
```

---

### 2. **start-app.bat** 🚀 (MOST USED)
**Purpose**: Start the complete application
**When to use**: Every time you want to run the application
**What it does**:
- Checks if MongoDB is running (starts if needed)
- Kills any existing processes on ports 5000 & 3000
- Starts backend server (http://localhost:5000)
- Starts frontend server (http://localhost:3000)
- Opens two terminal windows

**How to run**:
```
Double-click: start-app.bat
```
OR
```
start-app.bat
```

**Result**: Two command prompt windows will open showing server logs

---

### 3. **start-app.ps1** 🚀
**Purpose**: PowerShell version of start-app.bat
**When to use**: If you prefer PowerShell over CMD
**What it does**: Same as start-app.bat but with colored output

**How to run**:
```
Right-click → Run with PowerShell
```
OR
```
powershell -ExecutionPolicy Bypass -File start-app.ps1
```

---

### 4. **stop-app.bat** 🛑
**Purpose**: Stop all running servers
**When to use**: When you want to stop the application
**What it does**:
- Finds processes running on port 5000 (Backend)
- Finds processes running on port 3000 (Frontend)
- Terminates both processes

**How to run**:
```
Double-click: stop-app.bat
```
OR
```
stop-app.bat
```

**Alternative**: Just close the two server terminal windows

---

### 5. **START_HERE.md** 📖
**Purpose**: Comprehensive documentation
**When to use**: When you need detailed information
**What it contains**:
- Complete setup instructions
- Troubleshooting guide
- Feature list
- Database information
- Company information
- Manual setup commands

**How to read**: Open with any text editor or Markdown viewer

---

### 6. **QUICK_REFERENCE.txt** 📝
**Purpose**: Quick reference card
**When to use**: Keep open while working
**What it contains**:
- Quick commands
- Common issues & fixes
- URLs
- Test workflow
- Folder structure

**How to read**: Open with Notepad or any text editor

---

### 7. **EXECUTION_GUIDE.md** 📋
**Purpose**: This file - explains all helper files
**When to use**: To understand what each file does

---

## 🎯 Typical Workflow

### First Time Setup (Do Once)
```
1. Double-click: setup.bat
2. Wait for completion (may take a few minutes)
```

### Daily Use
```
1. Double-click: start-app.bat
2. Wait for browsers to open (or manually go to http://localhost:3000)
3. Use the application
4. When done: Double-click stop-app.bat (or close server windows)
```

---

## 🖥️ What You'll See

### After running start-app.bat:

**Window 1 - Startup Window**:
```
========================================
MEDIQUANTTA E-Commerce Application
========================================

[1/4] Checking MongoDB service...
MongoDB is already running.

[2/4] Checking for existing processes...

[3/4] Starting Backend Server...
Backend server starting on http://localhost:5000

[4/4] Starting Frontend Server...
Frontend server starting on http://localhost:3000

========================================
Application is starting!
========================================
```

**Window 2 - Backend Server**:
```
MEDIQUANTTA Backend Server

> mediquantta-backend@1.0.0 dev
> nodemon server.js

🚀 Mediquantta Backend Server running on port 5000
✅ MongoDB Connected: localhost
```

**Window 3 - Frontend Server**:
```
MEDIQUANTTA Frontend Server

> mediquantta-frontend@1.0.0 start
> react-scripts start

Compiled successfully!

You can now view mediquantta-frontend in the browser.

  Local:            http://localhost:3000
```

---

## 🌐 Access Points

Once started, access the application at:
- **Frontend**: http://localhost:3000 (Main application)
- **Backend**: http://localhost:5000/api/health (Health check)

---

## ⚠️ Common Issues

### Issue 1: "MongoDB is not running"
**Solution**:
```
net start MongoDB
```

### Issue 2: "Port already in use"
**Solution**:
```
stop-app.bat
```
Then try starting again.

### Issue 3: Script won't run (PowerShell)
**Solution**:
```
powershell -ExecutionPolicy Bypass -File start-app.ps1
```

### Issue 4: Database is empty
**Solution**:
```
cd backend
npm run seed
```

### Issue 5: Dependencies missing
**Solution**:
```
setup.bat
```

---

## 📂 File Locations

All helper files are in the root directory:
```
D:\PAPA_COMPANY\mediquantta_ecom\
├── setup.bat              ← Setup script
├── start-app.bat          ← Start script (Batch)
├── start-app.ps1          ← Start script (PowerShell)
├── stop-app.bat           ← Stop script
├── START_HERE.md          ← Full documentation
├── QUICK_REFERENCE.txt    ← Quick reference
└── EXECUTION_GUIDE.md     ← This file
```

---

## 💡 Tips

1. **Keep QUICK_REFERENCE.txt open** - It has all the commands you need
2. **Use start-app.bat for daily use** - It's the easiest way to start
3. **Don't close server windows while using** - They need to stay open
4. **Bookmark http://localhost:3000** - For quick access

---

## 🎓 Learning Path

### For Beginners:
1. Read QUICK_REFERENCE.txt first
2. Run setup.bat
3. Run start-app.bat
4. Go to http://localhost:3000
5. Refer to START_HERE.md when needed

### For Advanced Users:
1. Review START_HERE.md for architecture
2. Check manual commands in START_HERE.md
3. Modify scripts if needed
4. Explore the codebase

---

## 📞 Need Help?

If scripts don't work:
1. Check QUICK_REFERENCE.txt for common issues
2. Read troubleshooting section in START_HERE.md
3. Try manual commands from START_HERE.md
4. Contact: mediquantta@gmail.com

---

## ✅ Checklist

Before first use:
- [ ] MongoDB installed and service created
- [ ] Node.js and npm installed
- [ ] Ran setup.bat successfully
- [ ] Database seeded with products

For daily use:
- [ ] MongoDB service running
- [ ] Ran start-app.bat
- [ ] Both servers started (2 windows open)
- [ ] Browser opened to http://localhost:3000

---

**Happy Coding! 🚀**

*MEDIQUANTTA Pharmaceutical Private Limited*
*Ensure Better Health… Insure Better Life*
