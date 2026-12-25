// /hoc-nhac/tu-lam-beat/:bai: một bài của khóa Tự làm beat, mượn khối và máy phát của khóa Làm beat. Rời bài thì tắt đoạn đang nghe.
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { HAND_BEAT } from '../../content/tu-lam-beat';
import { HAND_BEAT_PATH, HOME } from '../hoc-nhac/paths';
import LessonView from '../hoc-nhac/LessonView';
import BeatBlock from '../lam-beat/BeatBlocks';
import { lessonSound } from '../lam-beat/play';

export default function HandBeatLessonPage() {
  const { bai } = useParams();
  useEffect(() => () => lessonSound.stop(), [bai]);
  return <LessonView key={bai} course={HAND_BEAT} bai={bai} back={[[HOME, 'Học nhạc']]} path={HAND_BEAT_PATH} block={b => <BeatBlock b={b} />} onQuiz={() => lessonSound.stop()} />;
}
