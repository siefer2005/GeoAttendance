# Campus Connect - Geo-Location Based Attendance System

A comprehensive mobile application for managing college attendance using React Native (Expo) with TypeScript and geo-location features.

## Features

### 🎯 Core Features
- **Role-based Authentication**: Separate login flows for Students and Teachers
- **Geo-location Attendance**: Location-based attendance marking with campus boundary validation
- **Real-time Dashboard**: Overview of classes, attendance summaries, and notifications
- **Class Management**: View and manage multiple classes with student lists
- **Attendance Reports**: Detailed reports and statistics for attendance tracking
- **User Profiles**: Personal information and settings management

### 📱 Screens
1. **Role Selection**: Choose between Student and Teacher roles
2. **Login Screens**: Separate authentication for each role
3. **Dashboard**: Overview with today's classes, attendance summary, and notifications
4. **Classes**: List of all classes with navigation to attendance
5. **Attendance**: Geo-location based attendance marking with student list
6. **Reports**: Detailed attendance statistics and reports
7. **Profile**: User information and app settings

### 🗺️ Location Features
- **Campus Boundary Validation**: Ensures attendance is marked within campus limits
- **Distance Calculation**: Shows distance from campus center
- **High Accuracy GPS**: Uses high-accuracy location services
- **Permission Management**: Handles location permissions gracefully

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: Expo Router
- **Location Services**: Expo Location
- **Icons**: Expo Vector Icons (Ionicons)
- **UI**: Custom dark theme with modern design

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CollegeAttendance
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device**
   - Install Expo Go on your mobile device
   - Scan the QR code displayed in the terminal
   - The app will load on your device

## Configuration

### Location Settings
The app is configured for a San Francisco campus by default. To customize for your campus:

1. Edit `utils/location.ts`
2. Update the campus boundaries and center coordinates:
   ```typescript
   const CAMPUS_BOUNDARIES = {
     north: YOUR_NORTH_LATITUDE,
     south: YOUR_SOUTH_LATITUDE,
     east: YOUR_EAST_LONGITUDE,
     west: YOUR_WEST_LONGITUDE,
   };

   const CAMPUS_CENTER = {
     latitude: YOUR_CENTER_LATITUDE,
     longitude: YOUR_CENTER_LONGITUDE,
   };
   ```

3. Adjust the maximum distance from campus:
   ```typescript
   const MAX_DISTANCE_FROM_CAMPUS = 500; // in meters
   ```

### App Configuration
- Edit `app.json` to customize app name, version, and permissions
- Update `package.json` for project metadata

## Usage

### For Teachers
1. Select "Teacher" role on the welcome screen
2. Login with your credentials
3. View today's classes on the dashboard
4. Tap "View" on any class to open attendance screen
5. Grant location permissions when prompted
6. Mark attendance for each student (Present/Late/Absent)
7. View reports and statistics in the Reports tab

### For Students
1. Select "Student" role on the welcome screen
2. Login with your credentials
3. View your class schedule and attendance status
4. Check notifications for any updates

## Project Structure

```
CollegeAttendance/
├── app/                    # Main application screens
│   ├── (tabs)/            # Tab navigation screens
│   ├── attendance/        # Attendance management
│   ├── _layout.tsx        # Root layout
│   ├── index.tsx          # Landing page
│   └── role-selection.tsx # Role selection screen
├── types/                 # TypeScript type definitions
├── utils/                 # Utility functions
│   └── location.ts        # Location services
├── components/            # Reusable components
├── constants/             # App constants
└── assets/               # Images and fonts
```

## Key Components

### Location Services (`utils/location.ts`)
- Campus boundary validation
- Distance calculation using Haversine formula
- Location permission management
- GPS accuracy handling

### Type Definitions (`types/index.ts`)
- User, Class, Student interfaces
- Attendance records with location data
- Notification types

### Attendance Screen (`app/attendance/[class].tsx`)
- Real-time location tracking
- Student list with attendance marking
- Location validation and status display

## Permissions

The app requires the following permissions:
- **Location**: For attendance marking and campus validation
- **Camera**: For QR code scanning (future feature)
- **Notifications**: For attendance alerts (future feature)

## Development

### Adding New Features
1. Create new screens in the `app/` directory
2. Add TypeScript interfaces in `types/index.ts`
3. Create utility functions in `utils/` directory
4. Update navigation in `app/_layout.tsx`

### Styling
- Uses a consistent dark theme
- Color scheme: Dark backgrounds (#1a1a1a, #333333)
- Accent color: Blue (#007AFF)
- Status colors: Green (Present), Red (Absent), Orange (Late)

### State Management
- Currently uses React hooks for local state
- Can be extended with Redux or Context API for global state

## Future Enhancements

- [ ] Real-time database integration (Firebase/Supabase)
- [ ] Push notifications for attendance alerts
- [ ] QR code attendance marking
- [ ] Offline support
- [ ] Multi-campus support
- [ ] Advanced reporting and analytics
- [ ] Student self-attendance marking
- [ ] Integration with existing school systems

## Troubleshooting

### Common Issues

1. **Location not working**
   - Ensure location permissions are granted
   - Check if GPS is enabled on device
   - Verify campus coordinates are correct

2. **App not loading**
   - Clear Expo cache: `expo start -c`
   - Restart development server
   - Check for TypeScript errors

3. **Build errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check Node.js version compatibility
   - Clear npm cache: `npm cache clean --force`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Campus Connect** - Making attendance tracking smarter and more efficient! 🎓
