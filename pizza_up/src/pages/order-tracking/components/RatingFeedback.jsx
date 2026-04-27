import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RatingFeedback = ({ onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const feedbackTags = [
    'Tez yetkazib berish',
    'Issiq pitsa',
    'Yoqimli haydovchi',
    'Aniq vaqtda',
    'Yaxshi qadoqlangan',
    'Ajoyib ta\'m'
  ];

  const handleTagToggle = (tag) => {
    setSelectedTags(prev =>
      prev?.includes(tag) ? prev?.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    onSubmit({ rating, feedback, tags: selectedTags });
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <h3 className="font-display text-xl font-semibold text-foreground mb-4">Tajribangizni baholang</h3>
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">Xizmatimizdan qanchalik mamnunsiz?</p>
          <div className="flex items-center justify-center space-x-2">
            {[1, 2, 3, 4, 5]?.map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform duration-200 hover:scale-110"
              >
                <Icon
                  name="Star"
                  size={40}
                  color={star <= (hoveredRating || rating) ? 'var(--color-warning)' : 'var(--color-border)'}
                  fill={star <= (hoveredRating || rating) ? 'var(--color-warning)' : 'none'}
                />
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-sm font-medium text-primary mt-2">
              {rating === 5 ? 'Ajoyib!' : rating === 4 ? 'Yaxshi!' : rating === 3 ? 'Yaxshi' : rating === 2 ? 'O\'rtacha' : 'Yomon'}
            </p>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-foreground mb-3">Nimani yoqtirdingiz?</p>
          <div className="flex flex-wrap gap-2">
            {feedbackTags?.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedTags?.includes(tag)
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-surface text-foreground hover:bg-muted'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div>
          <Input
            label="Qo'shimcha fikrlar (ixtiyoriy)"
            type="text"
            placeholder="Tajribangiz haqida bizga ayting..."
            value={feedback}
            onChange={(e) => setFeedback(e?.target?.value)}
            description="Sizning fikringiz bizga xizmatni yaxshilashga yordam beradi"
          />
        </div>

        <Button
          variant="default"
          fullWidth
          iconName="Send"
          iconPosition="left"
          onClick={handleSubmit}
          disabled={rating === 0}
        >
          Baholashni yuborish
        </Button>
      </div>
    </div>
  );
};

export default RatingFeedback;