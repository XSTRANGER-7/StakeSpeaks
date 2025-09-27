// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SessionManager is ReentrancyGuard, Ownable {
    IERC20 public immutable usdc;
    
    struct Session {
        uint256 id;
        address speaker;
        string title;
        string description;
        uint256 startTime;
        uint256 endTime;
        uint256 stakeAmount;
        uint256 totalStaked;
        uint256 totalSuperChats;
        bool isActive;
        bool isEnded;
        mapping(address => bool) hasStaked;
        mapping(address => uint256) stakes;
        address[] attendees;
    }
    
    struct SuperChat {
        address sender;
        uint256 amount;
        string message;
        uint256 timestamp;
    }
    
    mapping(uint256 => Session) public sessions;
    mapping(uint256 => SuperChat[]) public sessionSuperChats;
    uint256 public sessionCounter;
    
    address public treasury;
    uint256 public constant SPEAKER_PERCENTAGE = 70;
    uint256 public constant ATTENDEE_PERCENTAGE = 10;
    uint256 public constant TREASURY_PERCENTAGE = 20;
    
    event SessionCreated(uint256 indexed sessionId, address indexed speaker, string title, uint256 stakeAmount);
    event UserStaked(uint256 indexed sessionId, address indexed user, uint256 amount);
    event SuperChatSent(uint256 indexed sessionId, address indexed sender, uint256 amount, string message);
    event SessionEnded(uint256 indexed sessionId, uint256 speakerPayout, uint256 attendeePayout, uint256 treasuryPayout);
    
    constructor(address _usdc, address _treasury) {
        usdc = IERC20(_usdc);
        treasury = _treasury;
    }
    
    function createSession(
        string memory _title,
        string memory _description,
        uint256 _startTime,
        uint256 _endTime,
        uint256 _stakeAmount
    ) external {
        require(_startTime > block.timestamp, "Start time must be in the future");
        require(_endTime > _startTime, "End time must be after start time");
        require(_stakeAmount > 0, "Stake amount must be greater than 0");
        
        sessionCounter++;
        Session storage newSession = sessions[sessionCounter];
        newSession.id = sessionCounter;
        newSession.speaker = msg.sender;
        newSession.title = _title;
        newSession.description = _description;
        newSession.startTime = _startTime;
        newSession.endTime = _endTime;
        newSession.stakeAmount = _stakeAmount;
        newSession.isActive = false;
        newSession.isEnded = false;
        
        emit SessionCreated(sessionCounter, msg.sender, _title, _stakeAmount);
    }
    
    function stakeToJoin(uint256 _sessionId) external nonReentrant {
        Session storage session = sessions[_sessionId];
        require(session.id != 0, "Session does not exist");
        require(!session.hasStaked[msg.sender], "Already staked");
        require(block.timestamp < session.startTime, "Cannot stake after session starts");
        require(!session.isEnded, "Session has ended");
        
        require(usdc.transferFrom(msg.sender, address(this), session.stakeAmount), "Transfer failed");
        
        session.hasStaked[msg.sender] = true;
        session.stakes[msg.sender] = session.stakeAmount;
        session.totalStaked += session.stakeAmount;
        session.attendees.push(msg.sender);
        
        emit UserStaked(_sessionId, msg.sender, session.stakeAmount);
    }
    
    function sendSuperChat(uint256 _sessionId, uint256 _amount, string memory _message) external nonReentrant {
        Session storage session = sessions[_sessionId];
        require(session.id != 0, "Session does not exist");
        require(session.hasStaked[msg.sender], "Must be staked to send super chat");
        require(session.isActive, "Session is not active");
        require(_amount > 0, "Amount must be greater than 0");
        
        require(usdc.transferFrom(msg.sender, address(this), _amount), "Transfer failed");
        
        session.totalSuperChats += _amount;
        sessionSuperChats[_sessionId].push(SuperChat({
            sender: msg.sender,
            amount: _amount,
            message: _message,
            timestamp: block.timestamp
        }));
        
        emit SuperChatSent(_sessionId, msg.sender, _amount, _message);
    }
    
    function startSession(uint256 _sessionId) external {
        Session storage session = sessions[_sessionId];
        require(session.speaker == msg.sender, "Only speaker can start session");
        require(block.timestamp >= session.startTime, "Session not ready to start");
        require(!session.isActive, "Session already active");
        require(!session.isEnded, "Session has ended");
        
        session.isActive = true;
    }
    
    function endSession(uint256 _sessionId) external {
        Session storage session = sessions[_sessionId];
        require(session.speaker == msg.sender || msg.sender == owner(), "Only speaker or owner can end session");
        require(session.isActive, "Session is not active");
        require(!session.isEnded, "Session already ended");
        
        session.isActive = false;
        session.isEnded = true;
        
        uint256 totalRevenue = session.totalStaked + session.totalSuperChats;
        
        if (totalRevenue > 0) {
            uint256 speakerPayout = (totalRevenue * SPEAKER_PERCENTAGE) / 100;
            uint256 attendeePayout = (totalRevenue * ATTENDEE_PERCENTAGE) / 100;
            uint256 treasuryPayout = (totalRevenue * TREASURY_PERCENTAGE) / 100;
            
            // Pay speaker
            require(usdc.transfer(session.speaker, speakerPayout), "Speaker payment failed");
            
            // Pay attendees (shared equally)
            if (session.attendees.length > 0) {
                uint256 perAttendeePayout = attendeePayout / session.attendees.length;
                for (uint256 i = 0; i < session.attendees.length; i++) {
                    require(usdc.transfer(session.attendees[i], perAttendeePayout), "Attendee payment failed");
                }
            }
            
            // Pay treasury
            require(usdc.transfer(treasury, treasuryPayout), "Treasury payment failed");
            
            emit SessionEnded(_sessionId, speakerPayout, attendeePayout, treasuryPayout);
        }
    }
    
    function getSession(uint256 _sessionId) external view returns (
        uint256 id,
        address speaker,
        string memory title,
        string memory description,
        uint256 startTime,
        uint256 endTime,
        uint256 stakeAmount,
        uint256 totalStaked,
        uint256 totalSuperChats,
        bool isActive,
        bool isEnded,
        uint256 attendeeCount
    ) {
        Session storage session = sessions[_sessionId];
        return (
            session.id,
            session.speaker,
            session.title,
            session.description,
            session.startTime,
            session.endTime,
            session.stakeAmount,
            session.totalStaked,
            session.totalSuperChats,
            session.isActive,
            session.isEnded,
            session.attendees.length
        );
    }
    
    function getSessionSuperChats(uint256 _sessionId) external view returns (SuperChat[] memory) {
        return sessionSuperChats[_sessionId];
    }
    
    function hasUserStaked(uint256 _sessionId, address _user) external view returns (bool) {
        return sessions[_sessionId].hasStaked[_user];
    }
    
    function setTreasury(address _treasury) external onlyOwner {
        treasury = _treasury;
    }
}