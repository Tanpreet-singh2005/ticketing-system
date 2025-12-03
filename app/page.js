'use client';

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Train, User, CreditCard, MapPin, ArrowRight, Search, CheckCircle } from 'lucide-react';

const IndianRailwayReservation = () => {
  const [step, setStep] = useState(1);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [booking, setBooking] = useState({
    from: '',
    to: '',
    date: '',
    class: 'SL',
    passengers: 1,
    passengerDetails: [],
    trainNumber: '',
    trainName: '',
    fare: 0
  });

  const stations = [
    'New Delhi (NDLS)',
    'Mumbai Central (BCT)',
    'Kolkata (HWH)',
    'Chennai Central (MAS)',
    'Bangalore City (SBC)',
    'Hyderabad (HYB)',
    'Ahmedabad (ADI)',
    'Pune (PUNE)',
    'Jaipur (JP)',
    'Lucknow (LKO)'
  ];

  const trainClasses = [
    { code: '1A', name: 'First AC', fare: 2500 },
    { code: '2A', name: 'Second AC', fare: 1500 },
    { code: '3A', name: 'Third AC', fare: 1000 },
    { code: 'SL', name: 'Sleeper', fare: 400 },
    { code: '2S', name: 'Second Sitting', fare: 200 }
  ];

  const sampleTrains = [
    { number: '12301', name: 'Rajdhani Express', departure: '16:55', arrival: '08:35', duration: '15h 40m' },
    { number: '12951', name: 'Mumbai Rajdhani', departure: '17:15', arrival: '09:25', duration: '16h 10m' },
    { number: '12801', name: 'Purushottam SF Express', departure: '18:30', arrival: '14:30', duration: '20h 00m' },
    { number: '12615', name: 'Grand Trunk Express', departure: '19:45', arrival: '05:45', duration: '10h 00m' }
  ];

  const searchTrains = () => {
    if (!booking.from || !booking.to || !booking.date) {
      alert('Please fill all search fields');
      return;
    }
    setSearchResults(sampleTrains);
    setStep(2);
  };

  const selectTrain = (train) => {
    const selectedClass = trainClasses.find(c => c.code === booking.class);
    setSelectedTrain(train);
    setBooking({
      ...booking,
      trainNumber: train.number,
      trainName: train.name,
      fare: selectedClass.fare * booking.passengers
    });
    
    const passengers = [];
    for (let i = 0; i < booking.passengers; i++) {
      passengers.push({ name: '', age: '', gender: 'Male', berth: 'Lower' });
    }
    setBooking(prev => ({ ...prev, passengerDetails: passengers }));
    setStep(3);
  };

  const updatePassenger = (index, field, value) => {
    const updated = [...booking.passengerDetails];
    updated[index][field] = value;
    setBooking({ ...booking, passengerDetails: updated });
  };

  const confirmBooking = () => {
    const allFilled = booking.passengerDetails.every(p => p.name && p.age);
    if (!allFilled) {
      alert('Please fill all passenger details');
      return;
    }
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-green-600 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Train size={32} />
            <h1 className="text-3xl font-bold">Indian Railway Reservation</h1>
          </div>
          <p className="text-orange-100">Book your train tickets online - Fast, Easy & Secure</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-6xl mx-auto mt-8 px-4">
        <div className="flex justify-between items-center mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= s ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                {step > s ? <CheckCircle size={20} /> : s}
              </div>
              {s < 4 && <div className={`flex-1 h-1 ${step > s ? 'bg-green-600' : 'bg-gray-300'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Search */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Search size={24} />
              Search Trains
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">From Station</label>
                <select
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium"
                  value={booking.from}
                  onChange={(e) => setBooking({ ...booking, from: e.target.value })}
                >
                  <option value="">Select Station</option>
                  {stations.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">To Station</label>
                <select
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium"
                  value={booking.to}
                  onChange={(e) => setBooking({ ...booking, to: e.target.value })}
                >
                  <option value="">Select Station</option>
                  {stations.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Journey Date</label>
                <input
                  type="date"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium"
                  value={booking.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Class</label>
                <select
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium"
                  value={booking.class}
                  onChange={(e) => setBooking({ ...booking, class: e.target.value })}
                >
                  {trainClasses.map(c => (
                    <option key={c.code} value={c.code}>{c.name} - ₹{c.fare}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Passengers</label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium"
                  value={booking.passengers}
                  onChange={(e) => setBooking({ ...booking, passengers: parseInt(e.target.value) })}
                />
              </div>
            </div>
            <button
              onClick={searchTrains}
              className="w-full mt-6 bg-gradient-to-r from-orange-600 to-green-600 text-white py-4 rounded-lg font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Search size={20} />
              Search Trains
            </button>
          </div>
        )}

        {/* Step 2: Select Train */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Trains</h2>
            <div className="space-y-4">
              {searchResults.map(train => (
                <div key={train.number} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Train className="text-orange-600" size={24} />
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">{train.number} - {train.name}</h3>
                          <p className="text-sm font-semibold text-gray-800">{booking.from} → {booking.to}</p>
                        </div>
                      </div>
                      <div className="flex gap-6 mt-3">
                        <div className="flex items-center gap-2 text-gray-900">
                          <Clock size={16} />
                          <span className="font-bold">{train.departure}</span>
                        </div>
                        <ArrowRight className="text-gray-500" size={20} />
                        <div className="flex items-center gap-2 text-gray-900">
                          <Clock size={16} />
                          <span className="font-bold">{train.arrival}</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-800">({train.duration})</span>
                      </div>
                    </div>
                    <button
                      onClick={() => selectTrain(train)}
                      className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
                    >
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="mt-6 text-orange-600 font-semibold hover:underline"
            >
              ← Modify Search
            </button>
          </div>
        )}

        {/* Step 3: Passenger Details */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <User size={24} />
              Passenger Details
            </h2>
            <div className="bg-orange-50 p-4 rounded-lg mb-6">
              <p className="font-bold text-gray-900">{booking.trainNumber} - {booking.trainName}</p>
              <p className="text-sm font-semibold text-gray-800">{booking.from} → {booking.to} on {booking.date}</p>
            </div>
            <div className="space-y-6">
              {booking.passengerDetails.map((passenger, idx) => (
                <div key={idx} className="border border-gray-200 rounded-lg p-6">
                  <h3 className="font-bold mb-4 text-lg text-gray-900">Passenger {idx + 1}</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium placeholder-gray-500"
                      value={passenger.name}
                      onChange={(e) => updatePassenger(idx, 'name', e.target.value)}
                    />
                    <input
                      type="number"
                      placeholder="Age"
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium placeholder-gray-500"
                      value={passenger.age}
                      onChange={(e) => updatePassenger(idx, 'age', e.target.value)}
                    />
                    <select
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium"
                      value={passenger.gender}
                      onChange={(e) => updatePassenger(idx, 'gender', e.target.value)}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                    <select
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900 font-medium"
                      value={passenger.berth}
                      onChange={(e) => updatePassenger(idx, 'berth', e.target.value)}
                    >
                      <option>Lower</option>
                      <option>Middle</option>
                      <option>Upper</option>
                      <option>Side Lower</option>
                      <option>Side Upper</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 bg-green-50 p-6 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-900">Total Fare:</span>
                <span className="text-3xl font-bold text-green-600">₹{booking.fare}</span>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border-2 border-orange-600 text-orange-600 py-3 rounded-lg font-bold hover:bg-orange-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={confirmBooking}
                className="flex-1 bg-gradient-to-r from-orange-600 to-green-600 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all"
              >
                Continue to Payment
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Booking Confirmed */}
        {step === 4 && (
          <div className="bg-white rounded-xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600" size={48} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
            <p className="text-gray-800 font-semibold mb-6">Your ticket has been booked successfully</p>
            
            <div className="bg-orange-50 p-6 rounded-lg text-left mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-gray-800">PNR Number</p>
                  <p className="font-bold text-lg text-gray-900">{Math.floor(1000000000 + Math.random() * 9000000000)}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Train</p>
                  <p className="font-bold text-gray-900">{booking.trainNumber} - {booking.trainName}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Journey</p>
                  <p className="font-bold text-gray-900">{booking.from} → {booking.to}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Date</p>
                  <p className="font-bold text-gray-900">{booking.date}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Class</p>
                  <p className="font-bold text-gray-900">{trainClasses.find(c => c.code === booking.class)?.name}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Total Fare</p>
                  <p className="font-bold text-green-600">₹{booking.fare}</p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-orange-200">
                <p className="text-sm font-semibold text-gray-800 mb-3">Passengers:</p>
                {booking.passengerDetails.map((p, idx) => (
                  <div key={idx} className="mb-2">
                    <span className="font-bold text-gray-900">{idx + 1}. {p.name}</span>
                    <span className="text-gray-800 font-semibold"> - {p.age}yrs, {p.gender}, {p.berth} Berth</span>
                  </div>
                ))}
              </div>
            </div>
            
            <button
              onClick={() => { setStep(1); setSearchResults([]); setSelectedTrain(null); }}
              className="bg-gradient-to-r from-orange-600 to-green-600 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all"
            >
              Book Another Ticket
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-12 bg-gray-800 text-white py-6 text-center">
        <p className="text-sm">© 2024 Indian Railway Reservation System. All rights reserved.</p>
      </div>
    </div>
  );
};

export default IndianRailwayReservation;