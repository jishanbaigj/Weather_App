function LocationButton({ onLocation }) {
  return (
    <button
      onClick={onLocation}
      className="rounded-xl bg-green-600 px-5 py-3 text-white"
    >
      📍 Current Location
    </button>
  );
}

export default LocationButton;