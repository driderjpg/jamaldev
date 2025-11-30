import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DictionaryPopup from './DictionaryPopup';
import { englishBooks } from './data/booksData';

export default function BookReaderPage() {
  const navigate = useNavigate();
  const { bookId } = useParams();
  const [selectedWord, setSelectedWord] = useState('');
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });
  const [showDictionary, setShowDictionary] = useState(false);
  const [currentView, setCurrentView] = useState('pdf'); // 'pdf' or 'interactive'

  const book = englishBooks.find(b => b.id === parseInt(bookId));

  // Text selection - YALNIZ INTERACTIVE MODDA
  useEffect(() => {
    const handleTextSelection = () => {
      if (currentView !== 'interactive') return;
      
      const selection = window.getSelection();
      const text = selection.toString().trim();
      
      if (text && text.split(' ').length === 1) {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        
        setSelectedWord(text);
        setPopupPosition({
          x: rect.left + window.scrollX,
          y: rect.bottom + window.scrollY + 10
        });
        setShowDictionary(true);
      }
    };

    document.addEventListener('mouseup', handleTextSelection);
    return () => document.removeEventListener('mouseup', handleTextSelection);
  }, [currentView]);

  const closeDictionary = () => {
    setShowDictionary(false);
    setSelectedWord('');
    window.getSelection().removeAllRanges();
  };

  if (!book) {
    return <div>Book not found</div>;
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0F0F0F 0%, #1A1A1A 100%)',
      color: 'white',
      fontFamily: '"SF Pro Display", -apple-system, sans-serif',
      padding: '20px'
    }}>
      
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        padding: '20px',
        background: 'rgba(255,107,53,0.1)',
        borderRadius: '12px'
      }}>
        <div>
          <h1 style={{ color: '#FF6B35', margin: 0 }}>{book.title}</h1>
          <p style={{ color: '#888', margin: '5px 0 0 0', fontSize: '14px' }}>
            Level: {book.level} • {currentView === 'pdf' ? 'PDF View' : 'Interactive View'}
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          {/* View Toggle */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={() => setCurrentView('pdf')}
              style={{
                background: currentView === 'pdf' ? '#FF6B35' : 'transparent',
                color: currentView === 'pdf' ? 'white' : '#FF6B35',
                border: '2px solid #FF6B35',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              📄 PDF
            </button>
            <button 
              onClick={() => setCurrentView('interactive')}
              style={{
                background: currentView === 'interactive' ? '#FF6B35' : 'transparent',
                color: currentView === 'interactive' ? 'white' : '#FF6B35',
                border: '2px solid #FF6B35',
                padding: '8px 16px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              🎯 Interactive
            </button>
          </div>

          <button 
            onClick={() => navigate('/english/books')}
            style={{
              background: 'transparent',
              color: '#FF6B35',
              border: '2px solid #FF6B35',
              padding: '10px 20px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            ← Books
          </button>
        </div>
      </div>

      {/* PDF View */}
      {currentView === 'pdf' && (
        <div style={{
          background: 'white',
          borderRadius: '12px',
          overflow: 'hidden',
          height: '800px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            background: '#f5f5f5',
            padding: '15px',
            borderBottom: '1px solid #ddd',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span style={{ color: '#666', fontWeight: '600' }}>Original PDF Document</span>
            <span style={{ color: '#888', fontSize: '14px' }}>Switch to Interactive view for dictionary</span>
          </div>
          
          <iframe
            src={`https://docs.google.com/gview?url=${window.location.origin}${book.pdfUrl}&embedded=true`}
            style={{
              width: '100%',
              height: '100%',
              border: 'none'
            }}
            title="PDF Viewer"
          />
        </div>
      )}

      {/* Interactive View */}
      {currentView === 'interactive' && (
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '40px',
          minHeight: '600px',
          color: '#333',
          lineHeight: '1.8',
          fontSize: '17px'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '40px',
            paddingBottom: '20px',
            borderBottom: '3px solid #FF6B35'
          }}>
            <h1 style={{ color: '#FF6B35', marginBottom: '10px' }}>Interactive Vocabulary Practice</h1>
            <p style={{ color: '#666', fontSize: '16px' }}>
              <strong>SELECT ANY WORD TO SEE DICTIONARY POPUP!</strong>
            </p>
          </div>

          {/* SİZİN PDF-İNİZDƏN NÜMUNƏ MƏZMUN */}
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ color: '#FF6B35', marginBottom: '25px' }}>Sample from Your PDF</h2>
            
            <p style={{ marginBottom: '20px' }}>
              Learning <strong style={{ color: '#FF6B35' }}>English</strong> vocabulary is essential for effective 
              <strong style={{ color: '#FF6B35' }}> communication</strong>. Every 
              <strong style={{ color: '#FF6B35' }}> student</strong> should practice regularly to improve their 
              <strong style={{ color: '#FF6B35' }}> comprehension</strong> and expression skills.
            </p>

            <p style={{ marginBottom: '20px' }}>
              <strong style={{ color: '#FF6B35' }}>Consistency</strong> in learning new words leads to better 
              <strong style={{ color: '#FF6B35' }}> retention</strong> and 
              <strong style={{ color: '#FF6B35' }}> fluency</strong>. Use various methods like reading, 
              listening, and speaking to enhance your vocabulary.
            </p>

            <h3 style={{ color: '#FF6B35', marginBottom: '15px', marginTop: '30px' }}>Practice Area</h3>
            <p style={{ marginBottom: '20px' }}>
              Select any word in this text to see the dictionary popup with definition, 
              pronunciation, and examples. This interactive system helps you learn vocabulary 
              more effectively.
            </p>

            <div style={{
              background: '#f8f8f8',
              borderRadius: '8px',
              padding: '20px',
              marginTop: '30px',
              borderLeft: '4px solid #FF6B35'
            }}>
              <p style={{ margin: 0, color: '#666', fontStyle: 'italic' }}>
                💡 <strong>Note:</strong> This is a sample interactive version. For the complete book 
                with all images and formatting, switch to PDF view or download the original file.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Download Section */}
      <div style={{
        background: 'rgba(255,107,53,0.1)',
        borderRadius: '12px',
        padding: '20px',
        marginTop: '20px',
        color: '#CCCCCC',
        textAlign: 'center'
      }}>
        <h4 style={{ color: '#FF6B35', marginBottom: '15px' }}>Download Original PDF</h4>
        <a 
          href={book.pdfUrl}
          download
          style={{
            background: 'linear-gradient(45deg, #FF6B35, #FF8B35)',
            color: 'white',
            border: 'none',
            padding: '12px 30px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 600,
            textDecoration: 'none',
            display: 'inline-block'
          }}
        >
          💾 Download Complete PDF
        </a>
      </div>

      {/* Dictionary Popup */}
      {showDictionary && (
        <DictionaryPopup
          word={selectedWord}
          position={popupPosition}
          onClose={closeDictionary}
        />
      )}
    </div>
  );
}
