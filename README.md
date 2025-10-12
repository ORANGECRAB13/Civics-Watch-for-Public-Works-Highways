# Civic Watch - DPWH Infrastructure Tracker

A Map interface for tracking status, contractors, risks, etc. of DPWH (Department of Public Works and Highways) infrastructure projects in the Philippines. 

## Features

### 🗺️ Interactive Map
- Google Maps integration with custom markers
- Color-coded project status indicators
- Tap markers to view project details
- Smooth map navigation and zoom controls

### 🔍 Search & Filter
- Real-time search across project names and descriptions
- Filter by project status (Completed, In Progress, Planning)
- Filter by project type (Road Construction, Bridge Construction, etc.)
- Dynamic project count display

### 📋 Project Management
- Detailed project cards with key information
- Comprehensive project detail modals
- Progress tracking and budget information
- Contractor and timeline details

### 🎨 Interactive UI
- Clean, modern interface similar to Zillow
- Consistent color scheme and typography
- Smooth animations and transitions
- Mobile-responsive design

## Project Structure

```
civic-watch/
├── App.tsx                 # Main application component
├── src/
│   └── utils/
│       └── dpwhDataProcessor.ts  # Data processing utilities
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js and npm
- Expo CLI
- React Native development environment

### Installation

1. Navigate to the project directory:
```bash
cd DPWHapp/civic-watch
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

### Running on Different Platforms

- **Web**: `npm run web`
- **Android**: `npm run android`
- **iOS**: `npm run ios`

## Data Integration

### Using Your DPWH Data

The app includes a data processor utility (`src/utils/dpwhDataProcessor.ts`) that can convert your DPWH JSON files into the app's format.

To use your actual DPWH data:

1. **Update the data source** in `App.tsx`:
```typescript
import { loadDPWHData } from './src/utils/dpwhDataProcessor';

// Replace sampleProjects with your data
const [projects, setProjects] = useState([]);

useEffect(() => {
  loadDPWHData().then(setProjects);
}, []);
```

2. **Adjust coordinate conversion** in `dpwhDataProcessor.ts`:
The current UTM to lat/lng conversion is simplified. You may need to:
- Install a proper UTM conversion library
- Adjust the conversion parameters for your specific data
- Verify coordinate accuracy

3. **Customize project mapping**:
Modify the `processBridgeData` and `processRoadData` functions to match your data structure.

### Sample Data Structure

The app expects projects in this format:
```typescript
interface DPWHProject {
  id: string;
  title: string;
  type: 'Road Construction' | 'Bridge Construction' | 'Road Improvement' | 'Other';
  status: 'Completed' | 'In Progress' | 'Planning' | 'Unknown';
  location: { latitude: number; longitude: number };
  description: string;
  budget?: string;
  startDate?: string;
  expectedCompletion?: string;
  contractor?: string;
  progress: number;
  // Additional DPWH fields...
}
```

## Customization

### Colors and Styling
- Update the color scheme in the `styles` object
- Modify the Zillow blue (`#0066CC`) to match your brand
- Adjust status colors in the `getStatusColor` function

### Map Configuration
- Change the default map region in `mapRegion` state
- Adjust marker styles in the `marker` style
- Customize callout appearance

### Features
- Add new filter options in the filter chips section
- Implement additional project actions (reporting, sharing, etc.)
- Add user authentication and project favoriting

## Dependencies

- **expo**: ~54.0.13
- **react**: 19.1.0
- **react-native**: 0.81.4
- **react-native-maps**: ^1.26.14
- **react-native-paper**: ^5.14.5

## Performance Considerations

- The app limits data loading to 100 projects per type for performance
- Consider implementing pagination for larger datasets
- Use React.memo for expensive components if needed
- Implement proper error boundaries for production use

## Future Enhancements

- [ ] Real-time data updates
- [ ] Offline map caching
- [ ] Project photo galleries
- [ ] User reporting system
- [ ] Push notifications for project updates
- [ ] Advanced analytics dashboard
- [ ] Export functionality for project data

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and civic engagement purposes. Please ensure compliance with local data usage regulations when working with DPWH data.

## Support

For questions or issues:
1. Check the existing issues in the repository
2. Create a new issue with detailed information
3. Include screenshots and error messages when possible
