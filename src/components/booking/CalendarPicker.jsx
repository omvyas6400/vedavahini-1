import React from 'react';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const AUSPICIOUS_DATES = [5, 12, 19, 21, 26];

const CalendarPicker = ({ selectedDate, selectedTime, onDateSelect, onTimeSelect }) => {

    // Mock days generator
    const generateCalendar = () => {
        const days = [];
        for (let i = 1; i <= 30; i++) {
            days.push({
                date: i,
                isAuspicious: AUSPICIOUS_DATES.includes(i),
                isDisabled: i < new Date().getDate()
            });
        }
        return days;
    };

    const days = generateCalendar();
    const timeSlots = ["07:00 AM", "09:30 AM", "11:00 AM", "04:30 PM", "06:00 PM"];

    return (
        <div className="calendar-picker-container">
            {/* Date Selection */}
            <div className="cp-section">
                <h4 className="cp-title"><CalendarIcon size={18} /> Select Auspicious Date</h4>
                <div className="calendar-grid">
                    {days.map((day) => (
                        <button
                            key={day.date}
                            className={`day-cell ${day.isAuspicious ? 'auspicious' : ''} ${selectedDate === day.date ? 'selected' : ''} ${day.isDisabled ? 'disabled' : ''}`}
                            onClick={() => !day.isDisabled && onDateSelect(day.date)}
                            disabled={day.isDisabled}
                        >
                            <span className="date-num">{day.date}</span>
                            {day.isAuspicious && <span className="ausp-dot" title="Auspicious Day"></span>}
                        </button>
                    ))}
                </div>
                <div className="legend">
                    <span className="legend-item"><span className="dot ausp"></span> Auspicious</span>
                    <span className="legend-item"><span className="dot sel"></span> Selected</span>
                </div>
            </div>

            {/* Time Selection */}
            <div className="cp-section mt-6 top-border-dashed">
                <h4 className="cp-title"><Clock size={18} /> Select Muhurat (Time)</h4>
                <div className="time-slots-grid">
                    {timeSlots.map(time => (
                        <button
                            key={time}
                            className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                            onClick={() => onTimeSelect(time)}
                        >
                            {time}
                        </button>
                    ))}
                </div>
            </div>

            <style>{`
                .calendar-picker-container {
                    background: white;
                    border: 1px solid var(--color-border);
                    border-radius: var(--radius-md);
                    padding: 1.5rem;
                }

                .cp-title {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 1rem;
                    color: var(--color-text-main);
                    border-bottom: 1px solid var(--color-border);
                    padding-bottom: 0.5rem;
                }

                .calendar-grid {
                    display: grid;
                    grid-template-columns: repeat(7, 1fr);
                    gap: 6px;
                    margin-bottom: 1rem;
                }

                .day-cell {
                    aspect-ratio: 1;
                    border: 1px solid var(--color-border);
                    background: white;
                    border-radius: 4px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    position: relative;
                    transition: all 0.2s;
                }

                .day-cell:hover:not(.disabled) {
                    border-color: var(--color-primary);
                }

                .day-cell.selected {
                    background: var(--color-primary);
                    color: white;
                    border-color: var(--color-primary);
                }

                .day-cell.auspicious:not(.selected) {
                    background: rgba(253, 185, 19, 0.1);
                    border-color: rgba(253, 185, 19, 0.4);
                }

                .day-cell.disabled {
                    background: #f5f5f5;
                    color: #ccc;
                    cursor: not-allowed;
                }

                .ausp-dot {
                    width: 6px;
                    height: 6px;
                    background-color: var(--color-sacred-gold);
                    border-radius: 50%;
                    margin-top: 2px;
                }
                
                .day-cell.selected .ausp-dot { background-color: white; }

                .legend {
                    display: flex;
                    gap: 1rem;
                    font-size: 0.8rem;
                    color: var(--color-text-muted);
                }

                .legend-item { display: flex; align-items: center; gap: 6px; }
                .dot { width: 8px; height: 8px; border-radius: 50%; }
                .dot.ausp { background: var(--color-sacred-gold); }
                .dot.sel { background: var(--color-primary); }

                .top-border-dashed {
                    border-top: 1px dashed var(--color-border);
                    padding-top: 1.5rem;
                }

                .time-slots-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
                    gap: 0.75rem;
                }

                .time-slot {
                    padding: 0.5rem;
                    border: 1px solid var(--color-border);
                    border-radius: 4px;
                    background: white;
                    font-size: 0.9rem;
                    transition: all 0.2s;
                }

                .time-slot:hover {
                    border-color: var(--color-primary);
                    color: var(--color-primary);
                }

                .time-slot.selected {
                    background: var(--color-primary);
                    color: white;
                    border-color: var(--color-primary);
                }
            `}</style>
        </div>
    );
};

export default CalendarPicker;
