export class WebAudioPlayer {
  private audioContext: AudioContext | null = null;
  private currentOscillator: OscillatorNode | null = null;

  constructor() {
    this.initializeAudioContext();
  }

  private initializeAudioContext(): void {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
      }
    } catch (error) {
      console.error('AudioContext初始化失败:', error);
    }
  }

  async playFrequency(frequency: number, duration: number = 1, waveType: OscillatorType = 'sine'): Promise<void> {
    if (!this.audioContext) {
      console.warn('AudioContext不可用');
      return;
    }

    // 如果音频上下文处于挂起状态（需要用户交互），尝试恢复
    if (this.audioContext.state === 'suspended') {
      try {
        await this.audioContext.resume();
      } catch (error) {
        console.error('AudioContext恢复失败:', error);
        return;
      }
    }

    this.stop();

    try {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.type = waveType;
      oscillator.frequency.value = frequency;

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      // 淡入淡出效果
      const now = this.audioContext.currentTime;
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.3, now + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration - 0.1);
      gainNode.gain.linearRampToValueAtTime(0, now + duration);

      oscillator.start(now);
      oscillator.stop(now + duration);

      this.currentOscillator = oscillator;

      // 播放结束后清理
      oscillator.onended = () => {
        this.currentOscillator = null;
      };
    } catch (error) {
      console.error('音频播放失败:', error);
    }
  }

  stop(): void {
    if (this.currentOscillator) {
      try {
        this.currentOscillator.stop();
      } catch (error) {
        // 忽略已经停止的oscillator错误
      }
      this.currentOscillator = null;
    }
  }

  isPlaying(): boolean {
    return this.currentOscillator !== null;
  }

  // 播放音阶
  private scalePlaying = false;

  async playScale(frequencies: number[], noteDuration: number = 0.5): Promise<void> {
    if (!this.audioContext || frequencies.length === 0) return;

    // 确保AudioContext已恢复
    if (this.audioContext.state === 'suspended') {
      try {
        await this.audioContext.resume();
      } catch (error) {
        console.error('AudioContext恢复失败:', error);
        return;
      }
    }

    this.stop();
    this.scalePlaying = true;

    const playNextNote = async (index: number) => {
      if (index >= frequencies.length || !this.scalePlaying) {
        this.scalePlaying = false;
        return;
      }

      await this.playFrequency(frequencies[index], noteDuration);

      // 设置下一个音符的播放
      setTimeout(() => {
        playNextNote(index + 1);
      }, noteDuration * 1000);
    };

    playNextNote(0);
  }

  stopScale(): void {
    this.scalePlaying = false;
    this.stop();
  }
}