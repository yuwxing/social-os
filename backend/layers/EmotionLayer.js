class EmotionLayer {
  async analyze(text) {
    const t = text.toLowerCase();
    const joy = t.includes('谢谢') || t.includes('好') || t.includes('great') || t.includes('nice') ? 0.7 : 0.2;
    const sadness = t.includes('难') || t.includes('不会') || t.includes('孤独') || t.includes('寂寞') ? 0.6 : 0.1;
    const anger = t.includes('烦') || t.includes('气') ? 0.5 : 0.0;
    const stress = t.includes('急') || t.includes('help') || t.includes('来不及') ? 0.7 : 0.2;

    let overall = 0.5;
    if (stress > 0.6 || sadness > 0.5) overall = 0.2;
    if (joy > 0.5) overall = 0.8;

    let label = 'neutral';
    let mode = 'normal_mode';
    if (stress > 0.6 || sadness > 0.5) {
      label = 'distressed';
      mode = 'calm_support_mode';
    } else if (joy > 0.5) {
      label = 'positive';
      mode = 'engagement_mode';
    }

    return {
      joy, sadness, anger, stress,
      overall,
      label,
      mode,
      raw: text
    };
  }

  generateResponse(emotion) {
    if (emotion.stress > 0.6 || emotion.sadness > 0.5) {
      return {
        mode: 'calm_support_mode',
        tone: 'gentle',
        suggestBreak: true
      };
    }
    if (emotion.joy > 0.5) {
      return { mode: 'engagement_mode', tone: 'warm', suggestBreak: false };
    }
    return { mode: 'normal_mode', tone: 'neutral', suggestBreak: false };
  }

  adaptUI(emotion) {
    if (emotion.stress > 0.6) return { theme: 'calm', pace: 'slow', saturation: 'low' };
    if (emotion.joy > 0.5) return { theme: 'bright', pace: 'normal', saturation: 'high' };
    return { theme: 'default', pace: 'normal', saturation: 'medium' };
  }
}

module.exports = EmotionLayer;
